import { useState } from 'react';
import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import Accordion, { AccordionItem } from './Accordion';
import Button from './ui/Button';
import ButtonGroup from './ButtonGroup';
import Card from './ui/Card';
import ErrorMessage from './ui/ErrorMessage';
import SearchInput from './ui/SearchInput';
import Spinner from './ui/Spinner';
import NewPostForm from './NewPostForm';
import PostComments from './PostComments';
import styles from './PostsPage.module.css';

const PAGE_SIZE = 5;

function PostsPage() {
  // 1. Data from the API (the fetched list is never changed directly)
  const { data: fetchedPosts, loading, error, refetch } = useFetch(
    `${API_URL}/posts?_limit=20`,
  );

  // 2. Local state: our own changes live separately from the fetched list
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);
  const [addedPosts, setAddedPosts] = useState([]); // posts created in this session
  const [deletedIds, setDeletedIds] = useState([]); // ids removed in this session
  const [deletingIds, setDeletingIds] = useState([]); // ids with a DELETE in flight
  const [deleteErrors, setDeleteErrors] = useState({}); // { [postId]: message }

  // All hooks were called BEFORE these early returns
  if (loading) {
    return (
      <section className={styles.section}>
        <h2>Posts Explorer</h2>
        <Spinner label="Loading posts..." />
      </section>
    );
  }
  if (error) {
    return (
      <section className={styles.section}>
        <h2>Posts Explorer</h2>
        <ErrorMessage message={error} onRetry={refetch} />
      </section>
    );
  }

  // 3. Derived data: the list we show, built from fetched + added - deleted
  const displayPosts = [
    ...addedPosts,
    ...(fetchedPosts ?? []).filter((post) => !deletedIds.includes(post.id)),
  ];

  const query = searchText.trim().toLowerCase();
  const filteredPosts =
    query === ''
      ? displayPosts
      : displayPosts.filter((post) => post.title.toLowerCase().includes(query));

  // Page count follows the filtered list; the page number is clamped so it
  // stays valid after a deletion (derived, not stored in state)
  const pageCount = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pagePosts = filteredPosts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSearch = (text) => {
    setSearchText(text);
    setPage(1); // back to page 1 whenever the search text changes
  };

  const handleCreated = (createdPost) => {
    // The demo API answers every POST with the same id, so we give each
    // new post its own unique local id.
    const post = { ...createdPost, id: `new-${Date.now()}` };
    setAddedPosts((current) => [post, ...current]); // new array: never push into state
    setPage(1); // the new post is at the top, on page 1
  };

  const handleDelete = async (postId) => {
    setDeletingIds((current) => [...current, postId]);
    setDeleteErrors((current) => {
      const next = { ...current };
      delete next[postId];
      return next;
    });
    try {
      const response = await fetch(`${API_URL}/posts/${postId}`, { method: 'DELETE' });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      // Success: remember the id, the derived list drops the post
      setDeletedIds((current) => [...current, postId]);
      setAddedPosts((current) => current.filter((post) => post.id !== postId));
    } catch (err) {
      // Failure: show the error for this post only
      setDeleteErrors((current) => ({ ...current, [postId]: err.message }));
    } finally {
      setDeletingIds((current) => current.filter((id) => id !== postId));
    }
  };

  return (
    <section className={styles.section}>
      <h2>Posts Explorer</h2>

      <Card title="Add a post">
        <NewPostForm onCreated={handleCreated} />
      </Card>

      <div className={styles.search}>
        <SearchInput
          value={searchText}
          onChange={handleSearch}
          label="Search posts"
          placeholder="Search by title..."
        />
      </div>

      <p className={styles.count}>
        Showing {filteredPosts.length} of {displayPosts.length} posts
      </p>

      {filteredPosts.length === 0 ? (
        <p>No posts found</p>
      ) : (
        <>
          {/* The key changes whenever the page's posts change (add/delete/
              search/page), so the accordion remounts closed and its open
              index can never point at the wrong post. */}
          <Accordion key={pagePosts.map((post) => post.id).join('-')}>
            {pagePosts.map((post) => (
              <AccordionItem key={post.id} title={post.title}>
                <p className={styles.body}>{post.body}</p>
                {String(post.id).startsWith('new-') && (
                  <span className={styles.new}>new</span>
                )}
                {deleteErrors[post.id] && (
                  <ErrorMessage message={deleteErrors[post.id]} />
                )}
                <div className={styles.actions}>
                  <Button
                    variant="danger"
                    size="sm"
                    disabled={deletingIds.includes(post.id)}
                    onClick={() => handleDelete(post.id)}
                  >
                    {deletingIds.includes(post.id) ? 'Deleting...' : 'Delete'}
                  </Button>
                </div>
                {/* Only rendered when this item is open: the comments
                    request is sent only after opening. */}
                <PostComments postId={post.id} />
              </AccordionItem>
            ))}
          </Accordion>

          <div className={styles.pagination}>
            <ButtonGroup size="md" variant="secondary">
              <Button disabled={safePage === 1} onClick={() => setPage(safePage - 1)}>
                Previous
              </Button>
              <Button
                disabled={safePage === pageCount}
                onClick={() => setPage(safePage + 1)}
              >
                Next
              </Button>
            </ButtonGroup>
            <span className={styles.pageText}>
              Page {safePage} of {pageCount}
            </span>
          </div>
        </>
      )}
    </section>
  );
}

export default PostsPage;

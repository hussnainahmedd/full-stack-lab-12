import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';
import styles from './PostComments.module.css';

// Loads the comments of one post. This component is only rendered when
// its accordion item is open, so the request is only sent after opening.
function PostComments({ postId }) {
  const { data: comments, loading, error, refetch } = useFetch(
    `${API_URL}/posts/${postId}/comments`,
  );

  if (loading) return <Spinner label="Loading comments..." />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div>
      <h4 className={styles.heading}>Comments ({comments.length})</h4>
      <ul className={styles.list}>
        {comments.map((comment) => (
          <li key={comment.id} className={styles.item}>
            <p className={styles.meta}>
              <strong>{comment.name}</strong> &bull; {comment.email}
            </p>
            <p className={styles.body}>{comment.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostComments;

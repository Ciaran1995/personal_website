import { Link } from "react-router-dom";

// Placeholder; the full 404 page is built in a later step.
const NotFoundPage = () => {
  return (
    <div>
      <h1>Page not found</h1>
      <p>
        <Link to="/">Back to home</Link>
      </p>
    </div>
  );
}

export default NotFoundPage;

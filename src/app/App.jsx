import React, { Suspense } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import { Toaster } from "react-hot-toast";
const LoaderModal = React.lazy(() => import("../components/common/LoaderModal"));
const ErrorFallback = React.lazy(() =>
  import("../components/common/ErrorFallback")
);
import "../styles/App.css";
import AppRoutes from "./routes/AppRoutes";

// Loading fallback component
const LoadingFallback = () => <LoaderModal isLoading={true} />;

function App() {
  const [showSplash, setShowSplash] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <LoaderModal isLoading={true} />;
  }

  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error, errorInfo) => {
        // Log error to your error reporting service
        console.error("Application Error:", error, errorInfo);
      }}
    >
      <Toaster position="top-right" reverseOrder={false} />
      <Router>
        <div className="App">
          <Suspense fallback={<LoadingFallback />}>
            <AppRoutes />
          </Suspense>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;


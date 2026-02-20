import React from "react";

class ErrorBoundary extends React.Component {

  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.log("Error:", error);
    console.log("Info:", info);

    // Bonus: mock API log
    fetch("https://mockapi.io/errors", {
      method: "POST",
      body: JSON.stringify({ error: error.toString() })
    });
  }

  render() {
    if (this.state.hasError) {
      return <h3>Something went wrong 😢</h3>;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

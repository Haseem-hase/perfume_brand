"use client";

import { Component, type ReactNode } from "react";

interface HomeSectionErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface HomeSectionErrorBoundaryState {
  hasError: boolean;
}

export default class HomeSectionErrorBoundary extends Component<
  HomeSectionErrorBoundaryProps,
  HomeSectionErrorBoundaryState
> {
  state: HomeSectionErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): HomeSectionErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

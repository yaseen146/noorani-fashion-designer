import { Component, type ReactNode } from 'react'
export class ErrorBoundary extends Component<{
  message: string
  children: ReactNode
}> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <main role="alert">{this.props.message}</main>
    ) : (
      this.props.children
    )
  }
}

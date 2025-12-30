"use client";

import React, { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCcw } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(_: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[400px] w-full flex-col items-center justify-center p-4 text-center">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="h-10 w-10 text-destructive" />
          </div>
          <h2 className="mb-2 text-2xl font-heading font-bold text-brand-blue">
            Възникна неочаквана грешка
          </h2>
          <p className="mb-8 max-w-md text-muted-foreground">
            Извиняваме се за неудобството. Моля, опитайте да презаредите страницата или се върнете към началната страница.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              onClick={() => window.location.reload()}
              className="bg-brand-blue hover:bg-brand-blue/90"
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Презареждане
            </Button>
            <Button
              variant="outline"
              onClick={() => (window.location.href = "/")}
              className="border-brand-blue text-brand-blue hover:bg-brand-blue/5"
            >
              Към началната страница
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;


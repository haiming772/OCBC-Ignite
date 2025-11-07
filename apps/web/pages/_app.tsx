import type { AppProps } from "next/app";
import "../styles/globals.css";

/**
 * Custom App component that wires global providers.
 * TODO: Subscribe to voice overlay events via context provider.
 */
export default function AccessPilotApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}

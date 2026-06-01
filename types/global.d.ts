export {};

declare global {
  interface Window {
    __calEmbedInitialized?: boolean;
    __calEmbedInitPending?: boolean;
  }
}

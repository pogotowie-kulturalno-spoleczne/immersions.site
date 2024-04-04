export const getProductionUrl = (uri?: string) => {
  return (process.env.NODE_ENV === 'production' ? process.env.NEXT_PUBLIC_PRODUCTION_URL : `http://localhost:3000`) + `${uri ?? ''}`;
};
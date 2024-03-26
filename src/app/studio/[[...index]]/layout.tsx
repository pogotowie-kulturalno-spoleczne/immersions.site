export const metadata = {
  title: 'Sanity Studio',
};

export default function Layout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode
}) {
  return (
    <body>
      {children}
    </body>
  )
}
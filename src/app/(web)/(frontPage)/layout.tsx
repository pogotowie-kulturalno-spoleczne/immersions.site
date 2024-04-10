export default async function Layout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className='relative z-10 pointer-events-none snap-y snap-mandatory h-screen overflow-auto'>
        {children}
      </div>
    </>
  )
}
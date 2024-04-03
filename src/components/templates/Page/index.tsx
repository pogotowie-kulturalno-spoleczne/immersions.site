const Page = ({
  data,
}: {
  data: PageWithExtras<Page>
}) => {
  return (
    <main>
      <div className="flex flex-col gap-section">
        "{data.page.title}"
      </div>
    </main>
  )
}

export default Page

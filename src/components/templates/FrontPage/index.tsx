const FrontPage = ({
  data,
}: {
  data: PageWithExtras<FrontPage>
}) => {
  return (
    <main>
      <div className="flex flex-col gap-section">
        "{data.page.title}"
      </div>
    </main>
  )
}

export default FrontPage

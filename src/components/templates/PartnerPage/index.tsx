const PartnerPage = ({
  data,
}: {
  data: PartnerPage
}) => {
  return (
    <main>
      <div className="flex flex-col gap-section">
      "{data.page.title}"
      </div>
    </main>
  )
}

export default PartnerPage

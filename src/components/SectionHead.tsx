import './SectionHead.scss'

type TSectionHead = {
  title: string
  lead?: string
}

export const SectionHead = ({ title, lead }: TSectionHead) => (
  <div className="section-head">
    <h2>{title}</h2>
    {lead && <p className="section-head__lead">{lead}</p>}
  </div>
)

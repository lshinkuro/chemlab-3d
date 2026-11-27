import katex from 'katex'
import 'katex/contrib/mhchem'
import 'katex/dist/katex.min.css'

export default function Equation({ ce }: { ce: string }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(`\\ce{${ce}}`, { throwOnError: false }) }} />
}

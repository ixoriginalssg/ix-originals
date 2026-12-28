import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Blind Box Terms · IX Originals',
  description: 'The terms for ordering a Blind Box: a fixed-price, artist-designed hand-painted binder from IX Originals.',
}

const terms = [
  { t: 'What you are buying', b: 'A Blind Box is a fixed-price, hand-painted, full-cover binder designed entirely by the artist. You choose the binder size and the box; the artist chooses the composition, background, palette and style.' },
  { t: 'The boxes', b: 'Lite Box features one Pokémon. Full Box features up to two Pokémon. Prices are as listed on the website at the time of order. Blind Boxes do not include text, names or scenes requested by the client; those are available as a custom commission instead.' },
  { t: 'Your input', b: 'You may name up to two favourite Pokémon (one for Lite Box), give one word to describe the mood, and list colours to avoid. These guide the design but do not limit the artist’s interpretation. You may also leave every choice open as a full surprise.' },
  { t: 'No previews, no revisions', b: 'The design is not shared before delivery, and no sketches, progress photos or revisions are provided. Once the piece is complete, the artwork is final and cannot be changed.' },
  { t: 'Payment', b: 'Blind Boxes are paid in full upfront. Your order is confirmed, and your slot secured, once payment has been received. Prices are in SGD; for international orders, any currency conversion or transfer fees are borne by the client.' },
  { t: 'Waiting time', b: 'Blind Boxes are completed within 2–4 weeks of payment being received, depending on the current queue. Orders using a client-supplied or upgraded binder may take longer, and the waiting time starts once the binder is in hand.' },
  { t: 'Binders', b: 'A standard non-branded binder is included in the price. A Vault X binder may be selected as a paid upgrade, subject to stock. Clients may supply their own binder for a S$10–15 deduction; it must have a paintable surface and be confirmed before ordering, and unsuitable binders may be declined.' },
  { t: 'Cancellations and refunds', b: 'An order may be cancelled for a full refund before painting begins. Once painting has begun, no refund is issued. As the design is at the artist’s discretion, refunds are not given on the basis of personal preference for the finished artwork.' },
  { t: 'Handmade variation', b: 'Every Blind Box is painted by hand and is one of a kind. Brushwork, texture and colour will naturally vary, and these variations are not considered defects.' },
  { t: 'Collection and shipping', b: 'Pieces may be collected in Singapore or shipped. Shipping costs are borne by the client and quoted before dispatch. IX Originals is not responsible for delays or loss once a parcel has been handed to the courier, though tracked shipping is used wherever possible.' },
  { t: 'The reveal and portfolio use', b: 'Finished pieces are not posted publicly until after the client has received them, so the reveal stays yours. After delivery, pieces may be photographed and shared on the artist’s social media and portfolio. Clients who prefer not to have their piece shared may opt out when ordering.' },
  { t: 'Signature', b: 'Each piece is signed with the artist’s IX mark.' },
]

export default function BlindBoxTerms() {
  return (
    <>
      <Nav />
      <main>
        <section className="terms" style={{ paddingTop: '120px', paddingBottom: '90px', minHeight: '100vh' }}>
          <div className="container" style={{ maxWidth: '760px' }}>
            <span className="sectionLabel">The fine print</span>
            <h1 className="sectionTitle">Blind Box Terms</h1>
            <p className="sectionBody">
              These terms apply to all Blind Box orders. Please read them in full before ordering. Custom commissions are covered by the separate{' '}
              <Link href="/terms" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Commission Terms</Link>.
            </p>

            <div style={{ marginTop: '2.5rem' }}>
              {terms.map((item, i) => (
                <div
                  key={i}
                  style={{ padding: '1.4rem 0', borderBottom: '1px solid rgba(201,162,82,0.15)' }}
                >
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--gold)', marginBottom: '0.5rem' }}>
                    {i + 1}. {item.t}
                  </h2>
                  <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>{item.b}</p>
                </div>
              ))}
            </div>

            <p className="sectionBody" style={{ marginTop: '2rem' }}>
              By placing a Blind Box order, the client agrees to the terms set out above. For any questions, please contact{' '}
              <a href="https://instagram.com/ixoriginals" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold)', textDecoration: 'none' }}>
                @ixoriginals
              </a>{' '}
              before ordering.
            </p>

            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <Link href="/#blind-box" className="btnPrimary">Back to Blind Box</Link>
              <Link href="/" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '0.9rem' }}>← Back to home</Link>
            </div>

            <p style={{ marginTop: '3rem', fontSize: '0.8rem', color: 'var(--muted)', opacity: 0.7 }}>
              Last updated: December 2026
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

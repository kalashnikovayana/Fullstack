import './SpacePage.css'

const spaces = [
  { id: 1, name: 'White Wall', type: 'Workspace' },
  { id: 2, name: 'Long Window', type: 'Workspace' },
  { id: 3, name: 'Gengs Space', type: 'Workspace' },
  { id: 4, name: 'Seminar Room', type: 'Event Space' },
  { id: 5, name: 'Green Corner', type: 'Workspace' },
  { id: 6, name: 'Coffee Bar', type: 'Workspace' },
  { id: 7, name: 'Quiet Room', type: 'Workspace' },
  { id: 8, name: 'Rooftop', type: 'Event Space' },
]

export const SpacePage = () => {
  return (
    <section className="container">
      <h1 className="page-title">8 Comfy Workspace</h1>
      <p className="text space__text">
        We provide many attractive and unique workspaces so you will have no
        trouble finding the workspace you want.
      </p>

      <div className="space__list">
        {spaces.map((space) => {
          return (
            <div key={space.id} className="space">
              <div className="space__image image-placeholder"></div>
              <div className="space__label">
                <p className="space__name">{space.name}</p>
                <p className="meta">{space.type}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

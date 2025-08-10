const Card = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="card">
      {children}
    </div>
  )
}

const CardHeader = ({ children, title, description }: {children: React.ReactNode, title: string, description?: string}) => {
  return (
    <div className="card-header">
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  )
}

const CardContent = ({ children }: {children: React.ReactNode}) => {
  return (
    <div className="card-content">
      {children}
    </div>
  )
}

const CardFooter = ({ children }: {children: React.ReactNode}) => {
  return (
    <div className="card-footer">
      {children}
    </div>
  )
}


export { Card, CardHeader, CardContent, CardFooter }
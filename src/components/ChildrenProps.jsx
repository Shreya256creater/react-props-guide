function Card({children , title ,color= 'blue'}){
  const colorClasses = {
    blue: 'border-blue-500 bg-blue-100',
    green: 'border-green-500 bg-green-100',
    purple: 'border-purple-500 bg-purple-100',
    red: 'border-red-500 bg-red-100',
  };
  return (
    <div className={`border-l-4 ${colorClasses[color]} p-6 rounded-lg shadow-md`}>
      {title && (<h3 className="text-xl font-bold mb-3 text-gray-600">{title}</h3>)}
      <div className="text-gray-700">{children}</div>
    </div>
  )
}

function Container({children , layout = 'vertical'}){
  const layoutClasses = {
    vertical: "flex flex-col space-y-4",
    horizontal: "flex flex-row flex-wrap gap-4",
    grid:"grid grid-cols-1 md:grid-cols-2 gap-4",
  };

  return (
    <div className={layoutClasses[layout]}>{children}</div>
  )
}

function ChildrenProps() {
  return (
    <section className="p-8 bg-white rounded-xl shadow-lg">
       <h2>Children props</h2>
       <p> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ex minus corporis, voluptatibus doloribus, fugit vel et praesentium earum, sapiente iste .</p>
       <div className="space-y-6">
        <div>
          <h3> Card component with children
          </h3>
          <Container layout='grid'>
            <Card title="User profile" color="blue">
              <p className="mb-2">
                <strong>Name:</strong> Shreya Mishra
              </p>
              <p className="mb-2">
                <strong>Email:</strong> shreyamishra@gmail.com
              </p>
              <p className="mb-2">
                <strong>Role:</strong> Engineer
              </p>
            </Card>
            <Card title="User profile" color="green">
              <p className="mb-2">
                <strong>Name:</strong> Khushi Tiwari
              </p>
              <p className="mb-2">
                <strong>Email:</strong> khushitiwari@gmail.com
              </p>
              <p className="mb-2">
                <strong>Role:</strong> developer
              </p>
            </Card>
            <Card title="User profile" color="red">
              <p className="mb-2">
                <strong>Name:</strong> soha patel
              </p>
              <p className="mb-2">
                <strong>Email:</strong> sohapatel@gmail.com
              </p>
              <p className="mb-2">
                <strong>Role:</strong> Engineer
              </p>
            </Card>
          </Container>
        </div>
       </div>
    </section>
      
   
  )
}

export default ChildrenProps

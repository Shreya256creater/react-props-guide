function UserProfileCard({user,theme,action}){
    return(
      <div className={`p-6 rounded-xl shadow-lg ${theme.backgroundColor} ${theme.textColor}`}>


       <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${theme.avatarBg}`}>
        <span className="text-xl font-bold">
          {user.name.charAt(0)}
        </span>
      </div>


        <h4 className="text-2xl font-bold">{user.name}</h4>
        <p className="text-sm opacity-80 mb-4">{user.role}</p>
        {/* <span>{user.stats.posts}</span> */}
        {user.stats && (
          <div className="grid grid-cols-3 gap-4 text-center mb-6"> 
            {Object.entries(user.stats).map(([key, value]) => (
              <div key={key} >
                <div className="text-xl font-bold" >{value}</div>
                <div className="text-xs uppercase opacity-70">{key}</div>
              </div>
            ))
            
            }</div>)}
          
        {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={action.primary.onClick}
          className={`px-4 py-2 rounded ${action.primary.className}`}
        >
          {action.primary.label}
        </button>

        <button
          onClick={action.secondary.onClick}
          className={`px-4 py-2 rounded ${action.secondary.className}`}
        >
          {action.secondary.label}
        </button>
      </div>

        
        </div>
    );
}

function ComplexProps() {

  const users = [
    {
      user: {
        name:"alacsander I",
        email:"alacsander@example.com",
        avatar:"alacsander-avatar.png",
        role:"Admin",
        status:"Active",
        stats: {
          posts:145,
          followers: 2845,
          following:421,
        },
      },
      theme: {
        mode:"dark",
        // use Tailwind's opacity notation for a black transparent background
        backgroundColor:"bg-black/50",
        primaryColor:"green-600",
        secondaryColor:"bg-pink-800",
        // make text readable on the darker translucent background
        textColor: "text-white",
        avatarBg:"bg-purple-300",
        bdgbg:"bg-green-200",
      },
      action:{
        primary: {
          label: "View Profile",
          onClick: () => alert("Viewing profile of alacsander I"),
          className: "bg-gray-300 text-gray-800 hover:bg-blue-700",
        },
        secondary: {
          label: "Send Message",
          onClick: () => alert("Messaging alacsander I"),
          className: "bg-gray-300 text-gray-800 hover:bg-gray-400",
        }
      }


    }
  ];

  return (
    <div className="space-y-8"> 
      <div>

        <h3>User profile</h3>
        <div>
          {users.map((userData, index) => (
            <UserProfileCard key ={index} {...userData}></UserProfileCard>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ComplexProps;

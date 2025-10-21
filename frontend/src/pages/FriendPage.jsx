import { useQuery } from "@tanstack/react-query"
import { getUserFriends } from "../lib/api"
import {Link} from "react-router"

const FriendPage = () => {

    const {data,error} = useQuery({
        queryKey: ["getUserFriends"],
        queryFn: getUserFriends,
    })

    return (
        <div className="p-8 lg:p-16">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">Friends</h1>
            {data && data.map((friend) => (
                <div key={friend._id}
                        className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow mb-2">
                    <div className="card-body p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="avatar w-14 h-14 rounded-full bg-base-300">
                                    <img src={friend.profilePic} alt={friend.fullName} />
                                </div>
                                <div>
                                    <h3 className="font-semibold">{friend.fullName}</h3>
                                    <div className="flex flex-wrap gap-1.5 mt-1">
                                        <span className="badge badge-secondary badge-sm">
                                            Native: {friend.nativeLanguage}
                                        </span>
                                        <span className="badge badge-outline badge-sm">
                                            Learning: {friend.learningLanguage}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <Link to={`/chat/${friend._id}`} className="btn btn-outline" >Message</Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default FriendPage

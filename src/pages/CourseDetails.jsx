import { useLocation, useParams } from "react-router"

const CourseDetails = () => {

    const {courseId}=useParams();
    const location=useLocation();
    return (
        <>
        {console.log(courseId)}
        <h1 className="text-3xl">CourseDetails of {courseId}</h1>
        <h1 className="text-3xl">{location.pathname}</h1>
        
        </>
    )
}

export default CourseDetails
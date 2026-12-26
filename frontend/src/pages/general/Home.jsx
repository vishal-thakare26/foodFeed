import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../../styles/reels.css'
import ReelFeed from '../../components/ReelFeed'

const Home = () => {
    const [videos, setVideos] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate();
    // Autoplay behavior is handled inside ReelFeed

    useEffect(() => {
        axios.get("http://localhost:3000/api/food", { withCredentials: true })
            .then(response => {

                console.log(response.data);

                setVideos(response.data.foodItems)
            })
            .catch((error) => {
                console.error("Error fetching food items:", error.response ? error.response.data : error.message);
                if (error.response && error.response.status === 401) {
                    if (error.response.data.message === "User not found") {
                        navigate("/create-food");
                    } else {
                        navigate("/user/login");
                    }
                }
            })
            .finally(() => {
                setLoading(false)
            })
    }, [navigate])

    // Using local refs within ReelFeed; keeping map here for dependency parity if needed

    async function likeVideo(item) {
        try {
            const response = await axios.post("http://localhost:3000/api/food/like", { foodId: item._id }, { withCredentials: true })

            if (response.data.like) {
                console.log("Video liked");
                setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, isLiked: true, likeCount: (v.likeCount || 0) + 1 } : v))
            } else {
                console.log("Video unliked");
                setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, isLiked: false, likeCount: Math.max(0, (v.likeCount || 0) - 1) } : v))
            }
        } catch (error) {
            console.error("Error toggling like", error);
        }
    }

    async function saveVideo(item) {
        try {
            const response = await axios.post("http://localhost:3000/api/food/save", { foodId: item._id }, { withCredentials: true })

            if (response.data.save) {
                setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, isSaved: true, savesCount: (v.savesCount || 0) + 1 } : v))
            } else {
                setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, isSaved: false, savesCount: Math.max(0, (v.savesCount || 0) - 1) } : v))
            }
        } catch (error) {
            console.error("Error toggling save", error);
        }
    }

    return (
        <ReelFeed
            items={videos}
            onLike={likeVideo}
            onSave={saveVideo}
            emptyMessage="No videos available."
            isLoading={loading}
        />
    )
}

export default Home
import React, { useEffect, useState } from 'react'
import '../../styles/reels.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import ReelFeed from '../../components/ReelFeed'

const Saved = () => {
    const [ videos, setVideos ] = useState([])
    const [ loading, setLoading ] = useState(true)
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:3000/api/food/save", { withCredentials: true })
            .then(response => {
                const savedFoods = response.data.savedFoods.map((item) => ({
                    _id: item.food._id,
                    name: item.food.name,
                    video: item.food.video,
                    description: item.food.description,
                    likeCount: item.food.likeCount || 0,
                    savesCount: item.food.savesCount || 0,
                    commentsCount: item.food.commentsCount || 0,
                    foodPartner: item.food.foodPartner,
                    isLiked: item.food.isLiked,
                    isSaved: item.food.isSaved
                }))
                setVideos(savedFoods)
            })
            .catch(error => {
                console.error("Error fetching saved foods:", error);
                if (error.response && error.response.status === 401) {
                    navigate('/user/login');
                }
            })
            .finally(() => {
                setLoading(false)
            })
    }, [navigate])

    const removeSaved = async (item) => {
        try {
            await axios.post("http://localhost:3000/api/food/save", { foodId: item._id }, { withCredentials: true })
            setVideos((prev) => prev.filter((v) => v._id !== item._id))
        } catch (error) {
            console.error("Error removing saved video", error)
        }
    }

    async function likeVideo(item) {
        try {
            const response = await axios.post("http://localhost:3000/api/food/like", { foodId: item._id }, {withCredentials: true})
            if(response.data.like){
                setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, isLiked: true, likeCount: (v.likeCount || 0) + 1 } : v))
            }else{
                setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, isLiked: false, likeCount: Math.max(0, (v.likeCount || 0) - 1) } : v))
            }
        } catch (error) {
            console.error("Error toggling like", error);
        }
    }

    return (
        <ReelFeed
            items={videos}
            onLike={likeVideo}
            onSave={removeSaved}
            emptyMessage="No saved videos yet."
            isLoading={loading}
        />
    )
}

export default Saved
const reels = [
    {
        ismuted: true,
        username: "travel_with_arya",
        likeCount: 1243,
        isLiked: false,
        commentCount: 87,
        caption: "Lost in mountains again 🌿",
        video: "",
        userProfile: "https://randomuser.me/api/portraits/women/12.jpg",
        shareCount: 34,
        isFollowed: true
    },
    {
        ismuted: true,
        username: "coding.kraft",
        likeCount: 954,
        isLiked: true,
        commentCount: 42,
        caption: "Fixing bugs is my cardio.",
        video: "1.mp4",
        userProfile: "https://randomuser.me/api/portraits/men/54.jpg",
        shareCount: 18,
        isFollowed: false
    },
    {
        ismuted: true,
        username: "foodie_rider",
        likeCount: 3287,
        isLiked: false,
        commentCount: 203,
        caption: "Street momos >>>",
        video: "2.mp4",
        userProfile: "https://randomuser.me/api/portraits/men/25.jpg",
        shareCount: 76,
        isFollowed: true
    },
    {
        ismuted: true,
        username: "danceflow_kiara",
        likeCount: 5021,
        isLiked: true,
        commentCount: 341,
        caption: "This beat had me floating 🌀",
        video: "3.mp4",
        userProfile: "https://randomuser.me/api/portraits/women/41.jpg",
        shareCount: 110,
        isFollowed: false
    },
    {
        ismuted: true,
        username: "tech_digest",
        likeCount: 784,
        isLiked: false,
        commentCount: 65,
        caption: "AI will not replace you, a person using AI will.",
        video: "4.mp4",
        userProfile: "https://randomuser.me/api/portraits/men/31.jpg",
        shareCount: 22,
        isFollowed: true
    },
    {
        ismuted: true,
        username: "fit_journey_priya",
        likeCount: 2156,
        isLiked: true,
        commentCount: 119,
        caption: "Consistency > motivation.",
        video: "5.mp4",
        userProfile: "https://randomuser.me/api/portraits/women/19.jpg",
        shareCount: 58,
        isFollowed: true
    },
    {
        ismuted: true,
        username: "artistic_soul",
        likeCount: 1468,
        isLiked: false,
        commentCount: 78,
        caption: "Today’s doodle felt like a small storm on paper.",
        video: "6.mp4",
        userProfile: "https://randomuser.me/api/portraits/men/64.jpg",
        shareCount: 25,
        isFollowed: false
    },
    {
        ismuted: true,
        username: "startup_street",
        likeCount: 3076,
        isLiked: true,
        commentCount: 150,
        caption: "Build fast, learn faster 🚀",
        video: "5.mp4",
        userProfile: "https://randomuser.me/api/portraits/men/7.jpg",
        shareCount: 90,
        isFollowed: true
    },
    {
        ismuted: true,
        username: "saree_tales",
        likeCount: 2219,
        isLiked: false,
        commentCount: 132,
        caption: "Six yards of elegance ✨",
        video: "1.mp4",
        userProfile: "https://randomuser.me/api/portraits/women/3.jpg",
        shareCount: 47,
        isFollowed: false
    },
    {
        ismuted: true,
        username: "gaming_zen",
        likeCount: 4990,
        isLiked: true,
        commentCount: 412,
        caption: "Another day, another clutch 🎮🔥",
        video: "2.mp4",
        userProfile: "https://randomuser.me/api/portraits/men/88.jpg",
        shareCount: 150,
        isFollowed: true
    }
];


var allReels = document.querySelector('.all-reels')



function addData() {
    var sum = ""

    reels.forEach(function (elem, idx) {
        sum = sum + `  <div class="reel">
                   <video autoplay loop ${elem.ismuted ? 'muted' : ''} src="${elem.video}"></video>
                    <div class="mute" id=${idx}>
                    ${elem.ismuted ? '<i class="ri-volume-mute-fill"></i>' : '<i class="ri-volume-up-line"></i>'}
           
        </div>
                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userProfile}"
                                alt="">
                            <h4>${elem.username}</h4>
                            <button id=${idx} class='follow'>${elem.isFollowed ? 'Unfollow' : 'Follow'}</button>
                        </div>
                        <h3>${elem.caption}</h3>
                    </div>
                    <div class="right">
                        <div id=${idx} class="like">
                            <h4 class="like-icon icon">${elem.isLiked ? '<i class="love ri-heart-3-fill"></i>' : '<i class=" ri-heart-line"></i>'}</h4>
                            <h6>${elem.likeCount}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${elem.commentCount}</h6>
                        </div>
                        <div class="share">
                            <h4 class="share-icon icon"><i class="ri-send-plane-2-line"></i></h4>
                            <h6>${elem.shareCount}</h6>
                        </div>
                        <div class="menu">
                            <h4 class="menu-icon icon"><i class="ri-more-2-fill"></i></h4>
                        </div>
                    </div>
                </div>`
    })
    allReels.innerHTML = sum
}

addData()

allReels.addEventListener('click', function (dets) {

    if (dets.target.className == 'like') {
        if (!reels[dets.target.id].isLiked) {
            reels[dets.target.id].likeCount++
            reels[dets.target.id].isLiked = true
        } else {
            reels[dets.target.id].likeCount--
            reels[dets.target.id].isLiked = false
        }
        addData()
    }

    if (dets.target.className == 'follow') {
        if (!reels[dets.target.id].isFollowed) {
            reels[dets.target.id].isFollowed = true
        } else {
            reels[dets.target.id].isFollowed = false
        }
        addData()
    }


    if (dets.target.className == 'mute') {
        if (!reels[dets.target.id].ismuted) {
            reels[dets.target.id].ismuted = true
        } else {
            reels[dets.target.id].ismuted = false
        }
        addData()
    }



    // addData()
})
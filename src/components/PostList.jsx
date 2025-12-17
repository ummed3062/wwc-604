function PostList() {

    return (
        <div class="posts-container">
            <h2>Scheduled Posts</h2>
            <div class="posts-list-container">
                <div id="postsList" class="posts-list"></div>
                <div id="emptyPostsMessage" class="empty-posts-message">
                    No posts scheduled. Create your first post!
                </div>
            </div>
        </div>
    )
}

export default PostList
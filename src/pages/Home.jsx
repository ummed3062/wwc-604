import Header from "../components/Header"
import PostForm from "../components/PostForm"
import PostList from "../components/PostList"

function Home() {

    return (

        <>

            <div id="appContainer" class="min-h-screen">
                <Header />
                <div class="content-container">
                    <PostForm />
                    <PostList />

                </div>
            </div>
        </>

    )
}

export default Home
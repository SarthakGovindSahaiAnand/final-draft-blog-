import React, {useState, useRef, useEffect} from 'react'
import Header from './Header'
import styled from 'styled-components'
import { useNavigate } from "react-router-dom";
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import { useAuth } from '../contexts/AuthContext'
import SearchIcon from '@mui/icons-material/Search';

export default function Profile() {
    const [blogs, setBlogs] = useState([])
    const navigate = useNavigate();
    const searchRef = useRef()
    const [filter, setFilter] = useState("")
    
    const { currentUser, deleteBlog, listBlogsByAuthor } = useAuth()
    
    useEffect(() => {
        if (!currentUser) return
        const fetchUserBlogs = async () => {
            try {
                const allBlogs = await listBlogsByAuthor(currentUser.email);
                setBlogs(allBlogs);
            } catch (error) {
                console.error("Error fetching user blogs:", error);
                setBlogs([]);
            }
        };
        fetchUserBlogs();
    }, [currentUser, listBlogsByAuthor])

    const handleChange = () => {
        setFilter(searchRef.current.value.toLowerCase())
        handleSearch()
    }

    const handleSearch = () => {
        console.log(searchRef.current.value)
        setFilter(searchRef.current.value.toLowerCase())
    }

    return (
        <ParentContainer>
            <Header/>
            
            {blogs.length > 0 ? (
                <Container>
                    <Articles>
                        <ArticleSearchbar>  
                            <Bar >
                                <form onSubmit={handleSearch}>
                                    <SearchIcon type="submit"/>
                                    <input type="text" ref={searchRef} onChange={handleChange} placeholder="Search Article by Title..."/> 
                                </form>
                            </Bar> 
                        </ArticleSearchbar>
                        
                        {filter ? 
                            blogs.filter(filteredblog => filteredblog.title.toLowerCase().includes(filter)).slice(0).reverse().map((blog, key) => (
                                <ArticleCard key={key} >
                                    <ArticleTextDetails>                        
                                        <AuthorContainer>
                                            <Author>                                    
                                                <AuthorProfilePicture>
                                                    <AccountCircleIcon className="icon"/>
                                                </AuthorProfilePicture>
                                                <AuthorUserName>
                                                    {blog.author}
                                                </AuthorUserName>
                                            </Author>
                                            <Buttons>
                                                <p onClick={() => {
                                                    navigate(`/edit-blog/${blog.id}`)
                                                    console.log("edit button selected for" + blog.title)
                                                }} 
                                                >Edit</p>
                                                <p className="delete" onClick={async () => {
                                                    const dialog = window.confirm("Are you sure you want to delete?")
                                                    if(dialog === true){
                                                        console.log("yes, i want to delete")
                                                        await deleteBlog(blog.id)
                                                        setBlogs(await listBlogsByAuthor(currentUser.email));
                                                        alert("Blog Deleted")
                                                    }
                                                }}>Delete</p>
                                            </Buttons>
                                        </AuthorContainer>

                                        <ArticleTitle onClick={() => {
                                            navigate(`/blog/${blog.id}`)
                                        }}>
                                            {blog.title}
                                        </ArticleTitle>
                                                    
                                        <ArticleSubTitle>
                                            {blog.subHeading}
                                        </ArticleSubTitle>

                                        <ArticleFooter>
                                            <ArticleDatePosted>
                                                <p>{blog.date}</p>
                                            </ArticleDatePosted>
                                        </ArticleFooter>
                                        
                                    </ArticleTextDetails>

                                    <ArticlePicture>
                                    </ArticlePicture>
                                
                                </ArticleCard>
                        
                            )) :
                            blogs.slice(0).reverse().map((blog, key) => (
                                <ArticleCard key={key} >
                                    <ArticleTextDetails>                        
                                        <AuthorContainer>
                                            <Author>                                    
                                                <AuthorProfilePicture>
                                                    <AccountCircleIcon className="icon"/>
                                                </AuthorProfilePicture>
                                                <AuthorUserName>
                                                    {blog.author}
                                                </AuthorUserName>
                                            </Author>
                                            <Buttons>
                                                <p onClick={() => {
                                                    navigate(`/edit-blog/${blog.id}`)
                                                    console.log("edit button selected for" + blog.title)
                                                }} 
                                                >Edit</p>
                                                <p className="delete" onClick={async () => {
                                                    const dialog = window.confirm("Are you sure you want to delete?")
                                                    if(dialog === true){
                                                        console.log("yes, i want to delete")
                                                        await deleteBlog(blog.id)
                                                        setBlogs(await listBlogsByAuthor(currentUser.email));
                                                        alert("Blog Deleted")
                                                    }
                                                }}>Delete</p>
                                            </Buttons>
                                        </AuthorContainer>

                                        <ArticleTitle onClick={() => {
                                            navigate(`/blog/${blog.id}`)
                                        }}>
                                            {blog.title}
                                        </ArticleTitle>
                                                    
                                        <ArticleSubTitle>
                                            {blog.subHeading}
                                        </ArticleSubTitle>

                                        <ArticleFooter>
                                            <ArticleDatePosted>
                                                <p>{blog.date}</p>
                                            </ArticleDatePosted>
                                        </ArticleFooter>
                                        
                                    </ArticleTextDetails>

                                    <ArticlePicture>
                                    </ArticlePicture>
                                
                                </ArticleCard>
                        
                            ))
                        }
                    </Articles>
                </Container>
            ) : (
                <p>You don't have any blogs</p>
            )}
        </ParentContainer>
    )
}

const ParentContainer = styled.div`
    p{
        text-align: center;
        padding: 20px;
    }
`
const Container = styled.div`
    height: 150vh;
    padding: 10px 100px;
    display: flex;
    justify-content: space-between;
`
const Articles = styled.div`
    width: 100%;
    height: 250vh;
    overflow-y: scroll;
    ::-webkit-scrollbar{
        display: none;
    }
`
const ArticleSearchbar=styled.div`
        display: flex;
        justify-content: center;
        align-items: center;
`
const Bar = styled.div`
    display: flex;
    align-items: center;
    border: 1px solid #0582c3;
    width: 70%;
    padding: 5px;
    border-radius: 15px;
    color: #0582c3;
    form{
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        width: 100%;
        input{
        border: none;
        margin-left: 10px;
        outline: none;
        width: 100%;
        :hover{
            outline: none;
            cursor: text;
        }
    }
}
`
const ArticleCard = styled.div`
    margin: 20px;
    display: flex;
    justify-content: space-between;
    height: 170px;
    border-radius: 15px;
    overflow: hidden;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;
`
const ArticleTextDetails = styled.div`
    padding: 20px 20px;
    width: 60%;
`
const AuthorContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
`
const Author = styled.div`
    display: flex;
    align-items: center;
`
const AuthorProfilePicture = styled.div`
    border-radius: 50%;
    overflow: hidden;
    border: 1px solid #0582c3;
    width: 30px;
    height: 30px;
    margin-right: 8px;

    img{
        width: 30px;
        height: 30px;
        border-radius: 50%;
        overflow: hidden;
    }
    .icon{
        width: 30px;
        height: 30px;
        border-radius: 50%;
        overflow: hidden;
    }
`
const AuthorUserName = styled.div`
    font-size: 13px;
`
const Buttons = styled.div`
    display: flex;
    width: 17%;
    justify-content: space-between;

    .delete{
            color: red !important;
        }

    p{
        border: 1px solid grey;
        padding: 3px;
        font-size: 13px;
        cursor: pointer;

        :hover{
            background-color: lightgrey;
        }

    }
`
const ArticleTitle = styled.div`
    margin-top: 14px;
    font-weight: bold;
    font-size: 24px;
    width: 100%;
    overflow: hidden;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    :hover{
        text-decoration: underline;
        color: darkgrey;
    }
`
const ArticleSubTitle = styled.div`
    font-size: 14px;
` 
const ArticleFooter = styled.div`
    display: flex;
    font-size: 11px;
    margin-top: 30px;
    width: 100%;
    justify-content: center;
    color: grey;

    p{
        padding: 4px;
    }
`
const ArticleDatePosted = styled.div`
    font-size: 11px;    
`
const ArticlePicture = styled.div`
    img{
        height: 100%;
    }
`
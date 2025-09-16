import React, { useState, useRef, useEffect } from 'react'
import styled from 'styled-components'
import { useNavigate } from "react-router-dom";
import AccountCircleIcon from '@mui/icons-material/AccountCircle'

import SearchIcon from '@mui/icons-material/Search';
/* import BlogDataService from '../contexts/InMemoryDB' */
import { useAuth } from '../contexts/AuthContext'

function Article() {

    const [blogs, setBlogs] = useState([])
    const [currentBlog, setCurrentBlog] = useState({})
    const [filter, setFilter] = useState("")
    const navigate = useNavigate();
    const searchRef = useRef()
    const { currentUser, listBlogs /* , logout */ } = useAuth() // Added listBlogs, Removed logout from destructuring
    
        useEffect(() => {
            console.log("Article component useEffect triggered.");
            const fetchBlogs = async () => {
                try {
                    console.log("Calling listBlogs() from AuthContext...");
                    const all = await listBlogs();
                    console.log("listBlogs() returned:", all);
                    setBlogs(all);
                    console.log("Blogs state set to:", all);
                } catch (error) {
                    console.error("Error fetching blogs:", error);
                    setBlogs([]);
                }
            };
            fetchBlogs();
        }, [listBlogs])

        const handleChange = () => {
            setFilter(searchRef.current.value.toLowerCase())
            handleSearch()
        }

        const handleSearch = (e) => {
            if (e) e.preventDefault();
            console.log(searchRef.current.value)
            setFilter(searchRef.current.value.toLowerCase())
        }

    return (
            <Container>
                <LeftSide>
                    <ArticleSearchbar>  
                        <Bar >
                            <form onSubmit={handleSearch}>
                                <SearchIcon type="submit"/>
                                <input type="text" ref={searchRef} onChange={handleChange} placeholder="Search Article by Title..."/> 
                            </form>
                        </Bar> 
                    </ArticleSearchbar>
                
                <Articles>
                    
                {blogs && blogs.length > 0 ? (
                  filter ? 
                    blogs.filter(filteredblog => filteredblog.title.toLowerCase().includes(filter)).slice(0).reverse().map((blog, key) => (
                        <ArticleCard key={key} onClick={() => {
                                navigate(`/blog/${blog.id}`)
                        }}>
                            
                            <ArticleTextDetails>                        
                                <ArticleTitle>
                                    {blog.title}
                                </ArticleTitle>
                                            
                                <ArticleSubTitle>
                                    {blog.subHeading}
                                </ArticleSubTitle>

                                <ArticleFooter>
                                    <ArticleDatePosted>
                                        <p>{blog.datePosted}</p>
                                    </ArticleDatePosted>
                                    <ArticleClassTag>
                                        <p>{blog.Bclass}</p>
                                    </ArticleClassTag>
                                    <ArticleSubjectTag>
                                        <p>{blog.subject}</p>
                                    </ArticleSubjectTag>
                                    <ArticleTopicTag>
                                        <p>{blog.level}</p>
                                    </ArticleTopicTag>
                                </ArticleFooter>
                                
                            </ArticleTextDetails>
                        </ArticleCard>
                )) :
                    blogs.slice(0).reverse().map((blog, key) => (
                        <ArticleCard key={key} onClick={() => {
                                navigate(`/blog/${blog.id}`)
                        }}>
                            
                            <ArticleTextDetails>                        
                                <ArticleTitle>
                                    {blog.title}
                                </ArticleTitle>
                                            
                                <ArticleSubTitle>
                                    {blog.subHeading}
                                </ArticleSubTitle>

                                <ArticleFooter>
                                    <ArticleDatePosted>
                                        <p>{blog.datePosted}</p>
                                    </ArticleDatePosted>
                                    <ArticleClassTag>
                                        <p>{blog.Bclass}</p>
                                    </ArticleClassTag>
                                    <ArticleSubjectTag>
                                        <p>{blog.subject}</p>
                                    </ArticleSubjectTag>
                                    <ArticleTopicTag>
                                        <p>{blog.level}</p>
                                    </ArticleTopicTag>
                                </ArticleFooter>
                                
                            </ArticleTextDetails>
                        </ArticleCard>
                ))
                ) : (
                  <p>No blogs found.</p>
                )}
                </Articles>
        </LeftSide>

                <RightSideBar>
                    <Advert>
                    </Advert>
                </RightSideBar>
            </Container>
    );
}

export default Article

const Container = styled.div`
    font-family: 'Inter', sans-serif;
    height: 85vh;
    padding: 20px 50px;
    display: flex;
    max-width: 1200px;
    margin: 0 auto;
`
const LeftSide = styled.div`
    flex: 1;
`
const Articles = styled.div`
    height: 98%;
    width: 100%;
    max-width: 800px;
    margin: 20px auto;
    overflow-y: scroll;
    display: flex;
    flex-direction: column;
    align-items: center;

    ::-webkit-scrollbar{
        display: none;
    }
`
const ArticleSearchbar=styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10px 0;
`
const Bar = styled.div`
    display: flex;
    align-items: center;
    border: 1px solid #e0e0e0;
    width: 70%;
    padding: 8px 15px;
    border-radius: 20px;
    color: #666;
    background-color: #f7f7f7;
    box-shadow: none;

    form{
        display: flex;
        align-items: center;
        width: 100%;

        input{
            border: none;
            margin-left: 10px;
            outline: none;
            width: 100%;
            font-size: 1rem;
            color: #333;
            background-color: transparent;

            :hover{
                outline: none;
                cursor: text;
            }
            ::placeholder {
                color: #a0a0a0;
            }
        }
    }
`

const ArticleCard = styled.div`
    margin-bottom: 15px;
    display: flex;
    min-height: 100px;
    border-radius: 12px;
    overflow: hidden;
    background-color: #ffffff;
    cursor: pointer;
    transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    width: 100%;
    box-sizing: border-box;
    flex-direction: row;
    justify-content: flex-start;
    align-items: flex-start;
    padding: 15px;
    box-shadow: rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px;

    &:hover {
        transform: translateY(-4px);
        box-shadow: rgba(0, 0, 0, 0.1) 0px 10px 30px -5px, rgba(0, 0, 0, 0.1) 0px 4px 6px -2px;
    }
`
const ArticleTextDetails = styled.div`
    padding-right: 10px;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
`
const Author = styled.div`
    display: none; /* Removed from the card for a cleaner look */
`
const ArticleTitle = styled.div`
    margin-top: 5px;
    font-weight: 700;
    font-size: 1.1rem;
    line-height: 1.3; 
    color: #1a1a1a;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
`
const ArticleSubTitle = styled.div`
    font-size: 0.85rem;
    color: #4a4a4a;
    margin-top: 5px;
    margin-bottom: 10px;
    line-height: 1.4;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
` 
const ArticleFooter = styled.div`
    display: flex;
    font-size: 0.7em;
    margin-top: auto;
    padding-top: 10px;
    border-top: 1px solid #e0e0e0;
    width: 100%;
    justify-content: flex-start;
    color: #999;
    gap: 8px;
    overflow: hidden;

    p {
        padding: 4px 8px;
        background-color: #f0f4f7;
        border-radius: 4px;
        color: #555;
        font-weight: 500;
        font-size: 0.75rem;
        white-space: nowrap;
        border: 1px solid #d0dbe2;
    }
`
const ArticleDatePosted = styled.div`
    font-size: 0.8em;
    overflow: hidden;
    color: #888;
`
const ArticleClassTag = styled.div`
overflow: hidden;
`
const ArticleSubjectTag = styled.div`
overflow: hidden;
`
const ArticleTopicTag = styled.div`
    width: auto; 
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`

const RightSideBar = styled.div`
    display: none;
`
const Advert = styled.div`
    height: 70%;
    display: flex;
    align-items: center;
    justify-content: center;
`
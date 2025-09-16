import React, { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import Header from './Header'
import {useNavigate, Link} from 'react-router-dom'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import { useAuth } from '../contexts/AuthContext'
import SearchIcon from '@mui/icons-material/Search';

function Admin() {
    const [blogs, setBlogs] = useState([])
    const [users, setUsers] = useState([])
    const [isAdminState, setIsAdminState] = useState([])
    const [blogAccessStatus, setBlogAccessStatus] = useState({});
    
    const [filter, setFilter] = useState("")
    const [filteruser, setUserFilter] = useState("")

    const searchRef = useRef()
    const searchUserRef = useRef()
    const navigate = useNavigate();

    const { currentUser, isAdmin: isAuthAdmin, listBlogs, listUsers, deleteBlog, listBlogsByAuthor } = useAuth();
    const { checkBlogSpecificAccess } = useAuth();
    
    useEffect(() => {
        console.log("Admin component useEffect triggered.");
        console.log("  Current user in Admin useEffect:", currentUser);
        console.log("  isAuthAdmin in Admin useEffect:", isAuthAdmin);

        // The primary authorization check is handled by PrivateRoute.
        // We will remove this redundant check here to avoid premature returns.
        // if (!isAuthAdmin) {
        //     console.log("User is not admin, returning early");
        //     return;
        // }

        const fetchData = async () => {
            try {
                console.log("Fetching admin data...");
                
                // Show ALL blogs for admin management, not just admin's own blogs
                const allBlogs = await listBlogs();
                console.log("Blogs fetched:", allBlogs);
                setBlogs(allBlogs);

                // Fetch and store blog-specific access status for the current admin
                const accessStatus = {};
                if (currentUser && currentUser.role === "admin") {
                    for (const blog of allBlogs) {
                        const hasAccess = await checkBlogSpecificAccess(currentUser.uid, blog.id);
                        accessStatus[blog.id] = hasAccess;
                    }
                }
                setBlogAccessStatus(accessStatus);

                const allUsers = await listUsers();
                console.log("All users fetched:", allUsers);
                
                // Filter out disabled users and superadmins for the admin dashboard
                const enabledAndNonSuperAdmins = allUsers.filter(user => user.isDisabled === 0 && user.role !== 'superadmin');
                setUsers(enabledAndNonSuperAdmins);
                setIsAdminState(enabledAndNonSuperAdmins.filter(user => user.role === 'admin'));
            } catch (error) {
                console.error("Error fetching admin data:", error);
                setBlogs([]);
                setUsers([]);
                setIsAdminState([]);
            }
        };

        fetchData();
    }, [isAuthAdmin, currentUser, listBlogs, listUsers, listBlogsByAuthor, checkBlogSpecificAccess]);

    const handleChange = () => {
        setFilter(searchRef.current.value.toLowerCase())
        handleSearch()
    }

    const handleSearch = () => {
        console.log(searchRef.current.value)
        setFilter(searchRef.current.value.toLowerCase())
    }
    
    const handleUserChange = () => {
        setUserFilter(searchUserRef.current.value.toLowerCase())
        handleUserSearch()
    }

    const handleUserSearch = () => {
        console.log(searchUserRef.current.value)
        setUserFilter(searchUserRef.current.value.toLowerCase())
    }

    return (
        <ParentContainer>
            <Header/>
            <Container>
                <Articles>
                    <ArticleSearchbar>
                        <Bar>
                            <form onSubmit={handleSearch}>
                                <SearchIcon type="submit"/>
                                <input type="text" ref={searchRef} onChange={handleChange} placeholder="Search Article by Title..."/>
                            </form>
                        </Bar>
                    </ArticleSearchbar>

                    {filter ?
                        blogs.filter(filteredblog => filteredblog.title.toLowerCase().includes(filter)).slice(0).reverse().map((blog, key) => (
                            <ArticleCard key={key}>
                                <ArticleTextDetails>
                                    <Author>
                                        <AuthorUserName>
                                            {blog.author}
                                        </AuthorUserName>
                                        <Buttons>
                                            {currentUser && (currentUser.email === blog.author || currentUser.canManageAllBlogs || blogAccessStatus[blog.id]) && (
                                            <p className="edit" onClick={() => {
                                                navigate(`/edit-blog/${blog.id}`);
                                            }}>Edit</p>
                                            )}
                                            {currentUser && (currentUser.email === blog.author || currentUser.canManageAllBlogs || blogAccessStatus[blog.id]) && (
                                            <p className="delete" onClick={async () => {
                                                const dialog = window.confirm("Are you sure you want to delete this blog post?")
                                                if(dialog === true){
                                                    try {
                                                        await deleteBlog(blog.id, currentUser.email, currentUser.role); // Added currentUser.email and currentUser.role
                                                        setBlogs(prevBlogs => prevBlogs.filter(b => b.id !== blog.id));
                                                        alert("Blog Deleted Successfully!");
                                                    } catch (error) {
                                                        console.error("Failed to delete blog:", error);
                                                        alert("Failed to delete blog: " + error.message);
                                                    }
                                                }
                                            }}>Delete</p>
                                            )}
                                        </Buttons>
                                    </Author>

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
                        )) : blogs.length > 0 ? (
                        blogs.slice(0).reverse().map((blog, key) => (
                            <ArticleCard key={key}>
                                <ArticleTextDetails>
                                    <Author>
                                        <AuthorUserName>
                                            {blog.author}
                                        </AuthorUserName>
                                        <Buttons>
                                            {currentUser && (currentUser.email === blog.author || currentUser.canManageAllBlogs || blogAccessStatus[blog.id]) && (
                                            <p className="edit" onClick={() => {
                                                navigate(`/edit-blog/${blog.id}`);
                                            }}>Edit</p>
                                            )}
                                            {currentUser && (currentUser.email === blog.author || currentUser.canManageAllBlogs || blogAccessStatus[blog.id]) && (
                                            <p className="delete" onClick={async () => {
                                                const dialog = window.confirm("Are you sure you want to delete this blog post?")
                                                if(dialog === true){
                                                    try {
                                                        await deleteBlog(blog.id, currentUser.email, currentUser.role); // Added currentUser.email and currentUser.role
                                                        setBlogs(prevBlogs => prevBlogs.filter(b => b.id !== blog.id));
                                                        alert("Blog Deleted Successfully!");
                                                    } catch (error) {
                                                        console.error("Failed to delete blog:", error);
                                                        alert("Failed to delete blog: " + error.message);
                                                    }
                                                }
                                            }}>Delete</p>
                                            )}
                                        </Buttons>
                                    </Author>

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
                    ) : (
                        <p>No blogs found.</p>
                    )}
                </Articles>

                <RightSideBar>
                    <div>Admins</div>
                    {isAdminState.slice(0).reverse().map((admin, key) => (
                        <UserCard key={key}>
                            <UserDetails>
                                <UserEmail>{admin.email}</UserEmail>
                            </UserDetails>
                        </UserCard>
                    ))}

                    <div>All Users</div>
                    <ArticleSearchbar>
                        <Bar>
                            <form onSubmit={handleUserSearch}>
                                <SearchIcon type="submit"/>
                                <input type="text" ref={searchUserRef} onChange={handleUserChange} placeholder="Search User by Email..."/>
                            </form>
                        </Bar>
                    </ArticleSearchbar>
                    
                    {users.filter(user => filteruser ? user.email.toLowerCase().includes(filteruser) : true)
                        .slice(0).reverse().map((user, key) => (
                        <UserCard key={key}>
                            <UserDetails>
                                <UserEmail>{user.email}</UserEmail>
                            </UserDetails>
                        </UserCard>
                    ))}
                </RightSideBar>
            </Container>
        </ParentContainer>
    )
}

export default Admin

// Styled components remain the same as in your original code
const ParentContainer = styled.div`
    min-height: 100vh;
    background-color: var(--color-background-page);
`

const Container = styled.div`
    height: 80vh;
    padding: 10px 100px;
    display: flex;
    justify-content: space-between;
`

const Articles = styled.div`
    width: 70%;
    overflow-y: scroll;
    margin-top: 20px;
    height: 100%;
    ::-webkit-scrollbar{
        display: none;
    }
    flex-shrink: 1;
`

const ArticleSearchbar = styled.div`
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
    margin-bottom: 15px;
    display: flex;
    height: auto;
    min-height: 90px;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
    border: 1px solid #e0e0e0;
    background-color: #ffffff;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    width: 100%;
    box-sizing: border-box;
    flex-direction: column; /* Changed to column to allow content to flow vertically */
    justify-content: flex-start;
    align-items: center;

    &:hover {
        transform: translateY(-2px);
        box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px;
        border-color: #0582c3;
    }
`

const ArticleTextDetails = styled.div`
    padding: 12px 15px;
    width: 75%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100%;
`

const Author = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 5px;
`

const AuthorUserName = styled.div`
    font-size: 15px;
    color: #444;
    font-weight: 500;
`

const Buttons = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 10px;

    p {
        padding: 5px 10px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.9rem;
        font-weight: 500;
        transition: all 0.2s ease-in-out;
        border: 1px solid;
    }

    .edit {
        color: #0582c3;
        border-color: #0582c3;
        &:hover {
            background-color: #0582c3;
            color: white;
        }
    }

    .delete {
        color: red;
        border-color: red;
        &:hover {
            background-color: red;
            color: white;
        }
    }
`

const ArticleTitle = styled.div`
    margin-top: 3px;
    font-weight: 600;
    font-size: 19px;
    line-height: 1.2; 
    width: 100%;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
    color: #333;
    cursor: pointer;
    &:hover {
        color: #0582c3;
    }
`

const ArticleSubTitle = styled.div`
    font-size: 14px;
    color: #777;
    margin-top: 3px;
    line-height: 1.3;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
`

const ArticleFooter = styled.div`
    display: flex;
    font-size: 12px;
    margin-top: auto; 
    width: 100%;
    justify-content: flex-start;
    color: #999;
    gap: 8px;
    overflow: hidden;

    p{
        padding: 3px 6px;
        background-color: #f2f2f2;
        border-radius: 4px;
        color: #666;
        font-size: 11px;
        white-space: nowrap;
    }
`

const ArticleDatePosted = styled.div`
    font-size: 12px;
    overflow: hidden;
`

const ArticlePicture = styled.div`
    width: 25%;
    height: 100%;
    background-color: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ccc;
    font-size: 14px;
    
    img{
        height: 100%;
        width: 100%;
        object-fit: cover; 
    }
`

const RightSideBar = styled.div`
    width: 40%;
    padding: 15px;
    display: relative;
    overflow-y: scroll;
    ::-webkit-scrollbar{
        display: none;
    }
`

const UserCard = styled.div`
    margin: 10px 0;
    display: flex;
    justify-content: space-between;
    border-radius: 8px;
    border: 1px solid #e0e0e0;
    background-color: #ffffff;
`

const UserDetails = styled.div`
    padding: 10px 10px;
    width: 100%;
    display: flex;
    justify-content: space-between;
`

const UserEmail = styled.div`
    font-size: 14px;
    color: #333;
`

const UserButton = styled.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;

    p{
        border: 1px solid grey;
        padding: 3px 8px;
        font-size: 13px;
        cursor: pointer;
        border-radius: 4px;
        transition: all 0.2s ease;

        :hover{
            background-color: lightgrey;
        }
    }
`

const UnauthorizedMessage = styled.div`
    text-align: center;
    font-size: 24px;
    color: red;
    margin-top: 50px;
`
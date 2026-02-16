import { Box } from 'lucide-react'
import React from 'react'
import Button from './ui/Button'
import { useOutletContext } from 'react-router'

const Navbar = () => {
    const { isSignedIn, username, signIn, signOut } = useOutletContext<AuthContext>()
    const handleAuthClick = async () => {
        console.log("clicked")
        if (isSignedIn) {
            try {
                signOut();
            }
            catch (e) {
                console.log(e)
            }
            return;
        }

        try {
            console.log(1)
            await signIn();
        }
        catch (e) {
            console.log(e)
        }
    }

    return (
        <header className='navbar'>
            <nav className='inner'>
                <div className='left'>
                    <div className='brand'>
                        <Box className='logo' />
                        <span className="name">Draw.io</span>
                    </div>

                    <ul className='links capitalize'>
                        <a>products</a>
                        <a>community</a>
                        <a>enterprise</a>
                        <a>pricing</a>
                    </ul>
                </div>

                <div className='actions'>
                    {
                        isSignedIn ?
                            <>
                                <span className='greeting'>
                                    {
                                        username ? `hi ${username}` : `signed in`
                                    }
                                </span>
                                <Button size='sm' onClick={handleAuthClick} className='btn'>log out</Button>
                            </>
                            :
                            <>
                                <Button size='sm' onClick={handleAuthClick} className='btn' variant='ghost'>log in</Button>
                                <a href="#upload" className="cta">Get Started</a>
                            </>
                    }
                </div>

            </nav>

        </header>
    )
}

export default Navbar
import Link from 'next/link'

//teaching myself this stuff lolll. so for future ateeb reference starting something in a function same as react native. 
//header will contain links, use folder sturcture to point so make sure every folder you point to has a new page.tsx...

export default function Header() {
    return(
        <header className='bg-gray-900 text-white py-4 sticky top-0 z-50'>
            <div className='container mx-auto px-4 flex justify-between items-center'>
                <h1 className='text-xl font-semibold'>TownHall</h1>
                <nav className='hidden md:block'>
                    <ul className='flex gap-x-6'>
                        <li>
                            <Link href="/" className='hover:text-gray-300'>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/Feedback" className='hover:text-gray-300'>
                                Feedback
                            </Link>
                        </li>
                        <li>
                            <Link href="/Issues" className='hover:text-gray-300'>
                                Issues
                            </Link>
                        </li>
                        <li>
                            <Link href="/Login" className='hover:text-gray-300'>
                                Login
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
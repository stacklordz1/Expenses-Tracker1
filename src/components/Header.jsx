import { Wallet } from 'lucide-react'
import React from 'react'

const Header = () => {
    return (
        <div className='text-center mb-12'>
            <div className='flex items-center justify-center mb-6'>
                <div className='p-4 gradient-to-r from-slate-500 to-blue-800 rounded-2xl shadow-lg'>
                    <Wallet className='w-10 h-10 text-white' />
                </div>
            </div>
            <h1 className='text-5xl font-bold bg-gradient-to-r from-emerald-400 via-blue-400 to-slate-500
            bg-clip-text text-transparent mb-4'>FesCash</h1>
            <p className='text-xl text-gray-300'>Master your Finance</p>
        </div>
    )
}

export default Header
'use client'
import React from 'react'
import { Search, CirclePlus, LogIn, User } from 'lucide-react'
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import ListSubheader from '@mui/material/ListSubheader';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Button, InputAdornment, TextField } from '@mui/material';
import Image from 'next/image';
import LOGO from '@/assets/img/Logo.png'

const Menu = () => {
    const [value, setValue] = React.useState("")
    const inputRef = React.useRef(null)


    return (
        <div>
            <nav>
                <ul className='w-full flex items-center justify-between px-4'>
                    <li className='flex-grow'>
                        <Image src={LOGO} width={100} height={60} alt='logo'/>
                    </li>
                    <div className='flex items-center flex-1/2 gap-4'>
                        <li className='flex items-center flex-grow'>
                            <TextField
                                fullWidth
                                id="Search"
                                label="Search"
                                variant="outlined"
                                ref={inputRef}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Search />
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                                placeholder="Search"
                                value={value}
                                onChange={(e) => {
                                    setValue(e.currentTarget.value)
                                }} />
                            <FormControl sx={{ m: 1, minWidth: 150 }} size="medium">
                                <InputLabel htmlFor="grouped-native-select">Location</InputLabel>
                                <Select native defaultValue="" id="grouped-native-select" label="Grouping">
                                    <option aria-label="None" value="" />
                                    <optgroup label="Category 1">
                                        <option value={1}>Berlin</option>
                                        <option value={2}>Doseldorf</option>
                                    </optgroup>
                                    <optgroup label="Category 2">
                                        <option value={3}>Option 3</option>
                                        <option value={4}>Option 4</option>
                                    </optgroup>
                                </Select>
                            </FormControl>
                        </li>
                        <li className='flex flex-col items-center gap-2 cursor-pointer hover:text-gray-600'>
                            <LogIn />
                            <span>Login</span>
                        </li>
                        <li className='flex flex-col items-center justify-center gap-2 cursor-pointer hover:text-gray-600'>
                            <CirclePlus size={30} />
                            <span>Post an Ad</span>
                        </li>
                    </div>
                </ul>
            </nav>
        </div>
    )
}

export default Menu
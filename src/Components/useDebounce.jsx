import React, { useState, useEffect } from 'react'

export function useDebounce(value, delay) {
    const [debounceValue, setDebounceValue] = useState(value)
// console.log('debounceValue', debounceValue)
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebounceValue(value)
            // console.log('debounceset', value)
        }, delay)

        return () => {
            clearTimeout(handler);
        }
    }, [value])

    return debounceValue
}


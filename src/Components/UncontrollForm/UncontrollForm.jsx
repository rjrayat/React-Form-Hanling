import React, { useRef } from 'react'

const UncontrollForm = () => {
    const emailRef = useRef('')
    const passRef = useRef('')

    const submitHandle = e => {
        e.preventDefault()
        console.log(emailRef.current.value, passRef.current.value)
    }
  return (
    <div>
        <form action="" onSubmit={submitHandle}>
            <input ref={emailRef} type="email" name="email" id="" required /><br />
            <input ref={passRef} type="password" name="password" id="" required /><br />
            <input type="submit" value="Submit" />
        </form>
    </div>
  )
}

export default UncontrollForm
import React, { useState } from 'react'

const FormController = () => {
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const formHandler = (e) => {
        e.preventDefault()
        if (password.length < 6){
            setError('Password should be more than 6 character')
        }else {
            setError('')
        }
    }

    const onchangeController = e => {
        console.log(e.target.value)
        setPassword(e.target.value)

        
    }
  return (
    <div>
        <form action="" onSubmit={formHandler}>
            <input type="email" name="email" required id="" placeholder='Email' /><br />
            <input type="password" name="password" onChange={onchangeController} required defaultValue={password} id="" placeholder='Pass' /><br />
            <input type="submit" value="Send" />
            <p>{error}</p>
        </form>
    </div>
  )
}

export default FormController
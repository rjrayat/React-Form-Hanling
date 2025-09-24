import React from 'react'
import CustomHooks from './customHooks'

const Hooks = () => {
    const [name, setName] = CustomHooks('')
    const [email, setEmail] = CustomHooks('')

    const onSubmitHandler = e =>{
        e.preventDefault()

        console.log(name, email)
    }
  return (
    <div>
        <form action="" onSubmit={onSubmitHandler}>
            <input onChange={setName} defaultValue={name} type="text" name="name" id="" /><br />
            <input onChange={setEmail} defaultValue={email} type="email" name="email" id="" /><br />
            <input type="submit" value="submit" />
        </form>
    </div>

  )
}

export default Hooks
import React from 'react'
import Input from './Input'
import Button from './Button'

const Form = () => {
  return (
    <form>
        <p>
          <Input id="email" label="email" required/>
        </p>
        <p>
          <Input id="password" type="password" label="password"/>
        </p>
      <Button />
    </form>
  )
}

export default Form

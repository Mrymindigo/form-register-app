
import React, { Component } from 'react'
import './FormRegister.scss'

export default class FormRegister extends Component {

  constructor() {
    super()

    this.state = {
      submitted: false,
      allvalid: false,
      username: '',
      password: ''
    }

    this.submitHandler = this.submitHandler.bind(this)
    this.usernameValidationHandler = this.usernameValidationHandler.bind(this)
    this.passwordValidationHandler = this.passwordValidationHandler.bind(this)
  }

  submitHandler(event) {
    event.preventDefault();

    this.setState({
      submitted: true
    })

    if(this.state.username.length !== 0 && this.state.password.length !== 0){
      this.setState({
        allvalid : true
      })

      setTimeout(() => {
        this.setState({
          allvalid:false
        })
      }, 3000);
    }

    console.log(event);
  }

  usernameValidationHandler(event) {
    this.setState({
      username: event.target.value
    })
  }

  passwordValidationHandler(event) {
    this.setState({
      password: event.target.value
    })
  }

  render() {
    return (
      <div className='formContainer flex justify-center items-center flex-col gap-20 h-screen w-full bg-[#b2c0cad2]'>

        {this.state.submitted && this.state.allvalid && (
          <h2 className='text-stone-50 text-4xl'>welcome back !!</h2>
        )}
        

        <form action="#" onSubmit={this.submitHandler} className='flex flex-col gap-8 bg-[#dbe2e6] justify-center items-center py-8 px-5 rounded-xl w-[20%]'>

          <h1 className='font-bold text-2xl  flex justify-center items-center text-cyan-800'>
            login
          </h1>

          <div className="inputsContainer flex flex-col gap-3 justify-center items-center w-full">
            <input
              type="text"
              placeholder='username'
              value={this.state.username}
              onChange={this.usernameValidationHandler}
            />
            {this.state.submitted && this.state.username.length === 0 && (
              <span className='errorMessage text-red-700 text-lg'>please enter your username </span>
            )}

            <input
              type="password"
              placeholder='password'
              value={this.state.password}
              onChange={this.passwordValidationHandler}
            />
             {this.state.submitted && this.state.password.length === 0 && (
              <span className='errorMessage text-red-700 text-lg'>please enter your password </span>
            )}

            <span className='text-zinc-600'>
              don't remember your {""}
              <span>
                <a href="#" className='text-indigo-500 transition delay-100'>
                  password</a>
              </span>
            </span>
          </div>
          <input type="submit" value={'login'} className='submitInput text-cyan-50 transition delay-100' />
        </form>
      </div>
    )
  }
}


import './App.css';

import React, { Component } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';

export default class App extends Component {
  apikey=process.env.REACT_APP_NEWS_API
  state={
    progress:0
  }
setprogress=(progress)=>{
this.setState({progress:progress})
}

  render() {
    return (
      <>
      <BrowserRouter>
      <div>

    <Navbar/>
  <LoadingBar

  color="red"
  progress={this.state.progress}/>
    <Routes>
    <Route exact path='/' element={<News setprogress={this.setprogress} apikey={this.apikey} key="general" pagesize={5} country="in" category='general'/>}/>
   <Route exact path='/business' element={<News setprogress={this.setprogress} apikey={this.apikey} key="business" pagesize={5} country="in" category='business'/>}/>
   <Route exact path='/entertainment' element={<News setprogress={this.setprogress} apikey={this.apikey} key="entertainment" pagesize={5} country="in" category='entertainment'/>}/>
  
   <Route exact path='/health' element={<News setprogress={this.setprogress} apikey={this.apikey} key="health" pagesize={5} country="in" category='health'/>}/>
   <Route exact path='/science' element={<News setprogress={this.setprogress} apikey={this.apikey} key="science" pagesize={5} country="in" category='science'/>}/>
   <Route exact path='/sports' element={<News setprogress={this.setprogress} apikey={this.apikey} key="sports" pagesize={5} country="in" category='sports'/>}/>
   <Route exact path='/tech' element={<News setprogress={this.setprogress} apikey={this.apikey} key="technology" pagesize={5} country="in" category='technology'/>}/>
    </Routes>
      </div>
      </BrowserRouter>
      </>
    )
  }
}

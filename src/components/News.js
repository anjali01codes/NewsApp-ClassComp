import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component';

export class News extends Component {
  static defaultProps = {
    country: "in",
    pagesize: 5,
    category: 'general'
  }
  static propTypes = {
    country: PropTypes.string,
    pagesize: PropTypes.number,
    category: PropTypes.string
  }
  capitalize = (s) => {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalres:0
    }
    document.title = `${this.capitalize(this.props.category)}-DailyNews`
  }
  update = async () => {
    this.props.setprogress(10);
    const p = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apikey}&page=${this.state.page}&pageSize=${this.props.pagesize}`;
    console.log(this.state.page);
    this.setState({ loading: true });
   const data = await fetch(p);
    this.props.setprogress(30);
    const parsed = await data.json();
    this.props.setprogress(70);
    console.log(parsed);
    this.setState({
      articles: parsed.articles,
      totalres: parsed.totalResults,
      loading: false
    })
    this.props.setprogress(100);
  }
  async componentDidMount() {
    this.update();
  }
 /* handleprev = async () => {
    /* let p = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=15a2499c4435447e8dd68fd98ba7400c&page=${this.state.page - 1}&pageSize=${this.props.pagesize}`;
     this.setState({ loading: true });
     let data = await fetch(p);
     let parsed = await data.json();
     this.setState(
       {
         page: this.state.page - 1,
         articles: parsed.articles,
         loading: false
       }
     )
    this.setState({ page: this.state.page - 1 })
    this.update();

  }*/
 /* handlenext = async () => {
    console.log("next");
    /*if(this.state.page+2 > Math.ceil(this.state.totalres/this.props.pagesize)){
    
    }   */
    /* let p = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=15a2499c4435447e8dd68fd98ba7400c&page=${this.state.page + 1}&pageSize=${this.props.pagesize}`;
     this.setState({ loading: true });
     let data = await fetch(p);
     let parsed = await data.json();
 
 
     this.setState(
       {
         page: this.state.page + 1,
         articles: parsed.articles,
         loading: false
       })
    this.setState({ page: this.state.page + 1 })
    this.update();
  }*/
  fetchData=async()=>{
    this.setState({page:this.state.page+1});
    const p = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apikey}&page=${this.state.page+1}&pageSize=${this.props.pagesize}`;
    this.setState({ loading: false });
    const data = await fetch(p);
    const parsed = await data.json();
    console.log(parsed);
    this.setState({
      articles: this.state.articles.concat(parsed.articles),
      totalres: parsed.totalResults,
      loading: false
    })
  }
  render() {
    return (
      <>
     
       
          <h2 className="mb-4 text-center" style={{ margin: '35px 0px' }}>Daily News-Top {this.capitalize(this.props.category)} Headlines</h2>
       {(this.state.loading) && <Spinner />}
          
          <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchData}
          hasMore={this.state.articles.length !== this.state.totalres}
        loader={<Spinner/>}
         >
          
          <div className="container">
          
          <div className="row">
            {this.state.articles.map((element) => {
              return <div className="col-md-4">
                <NewsItem title={element.title ? element.title : " "} description={element.description ? element.description : " "} imageurl={element.urlToImage} newsurl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />
              </div>
            })}

          </div>
          </div>
          </InfiniteScroll>
         { /*<div className="container d-flex justify-content-between">
            <button disabled={this.state.page <= 1} type="button" className="btn btn-dark" onClick={this.handleprev}>&larr; Previous</button>
            <button disabled={(this.state.page + 2 > Math.ceil(this.state.totalres / this.props.pagesize))} type="button" className="btn btn-dark" onClick={this.handlenext}>Next &rarr;</button>
          </div>
        </div>
          */ }
      
      </>
    )
  }
}

export default News 

import React, { Component } from "react";
import NewsItems from "./NewsItems";
import Spinner from "./Spinner";
export default class News extends Component {
  
  constructor() {
    super();
    this.state = {
        articles : [],
        loading : false,
        page: 1
    };
  }
  async componentDidMount(){
    this.updateNews()
  }

  async updateNews(){
    this.setState({loading:true});
    let url = `https://newsapi.org/v2/top-headlines?&country=us&category=${this.props.category}&apiKey=2b696a6cb033448aa7bc69c5952c7c21&page=${this.state.page}&pageSize=${this.props.pageSize}`
    let data = await fetch(url)
    let parsedData = await data.json()
    this.setState({articles : parsedData.articles, totalResults : parsedData.totalResults, loading : false})
  }


  handleNextClick = async ()=>{
        this.setState({page : this.state.page + 1})
        this.updateNews()
  }
  handlePrevClick = async ()=>{
    this.setState({page : this.state.page - 1})
    this.updateNews()
  }

  render() {
    return (
      <div className="container my-3">
        {this.state.loading && <Spinner/>}
        <h1 className="text-center" style={{margin:'35px 0px'}}><b>Top Headlines</b></h1>
        <div className="row">
            {!this.state.loading && this.state.articles.map((element)=>{
                  return <div key={element.url} className="col-md-4">
                    <NewsItems
                        title={element.title}
                        description={element.description}
                        imageUrl={element.urlToImage}
                        newsUrl = {element.url}
                        author = {element.author? element.author : 'Unknown '}
                        date = {element.publishedAt}
                        source = {element.source.name}

                    />
                </div>
            })}    
        </div>
        <div className="container d-flex justify-content-between">
            <button disabled={this.state.page<=1} type="button" className="btn btn-primary" onClick={this.handlePrevClick}> &larr; Previous</button>
            <button disabled={this.state.page +1 >Math.ceil(this.state.totalResults/this.props.pageSize)} type="button" className="btn btn-primary" onClick={this.handleNextClick}>Next &rarr;</button>
        </div>
      </div>
    );
    }
}


import React, { useEffect, useState } from "react";
import NewsItems from "./NewsItems";
import Spinner from "./Spinner";
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  document.title = `${props.category} - News`;

  useEffect(() => {
    updateNews();
  }, []);

  const updateNews = async () => {
    props.setProgress(0);
    setLoading(true); 
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=${props.apiKey}&page=${props.page}&pageSize=${props.pageSize}`;

    let data = await fetch(url);
    let parsedData = await data.json();

    props.setProgress(30);

    setArticles(parsedData.articles);
    setTotalResults(parsedData.totalResults);
    setLoading(false);

    props.setProgress(100);
  };

  const handleLoadMoreData = async () => {
    const nextPage = page + 1;
    setPage(nextPage);
    setLoading(true);

    const { category, pageSize, apiKey } = props;
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}&page=${nextPage}&pageSize=${pageSize}`;

    let data = await fetch(url);
    let parsedData = await data.json();

    setArticles((prevArticles) => [...prevArticles, ...parsedData.articles]);
    setTotalResults(parsedData.totalResults);
    setLoading(false);
  };

  return (
    <>
      {loading && <Spinner />}
      <h1 className="text-center" style={{ margin: "20px 0px", marginTop:"80px"}}>
        <b>Top Headlines From {props.category} Category</b>
      </h1>

      <InfiniteScroll
        dataLength={articles.length}
        next={handleLoadMoreData}
        hasMore={articles.length < totalResults}
        loader={<Spinner />}
        endMessage={
          totalResults > 0 ? (
            <p style={{ textAlign: "center" }}>
              <b>No more articles.</b>
            </p>
          ) : null
        }
      >
        <div className="container">
          <div className="row">
            {articles.map((element) => (
              <div key={element.url} className="col-md-4">
                <NewsItems
                  title={element.title}
                  description={element.description}
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                  author={element.author || "Unknown"}
                  date={element.publishedAt}
                  source={element.source.name}
                />
              </div>
            ))}
          </div>
        </div>
      </InfiniteScroll>
    </>
  );
};

export default News;

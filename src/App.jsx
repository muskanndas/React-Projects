import React from 'react'
import Cards  from  './components/Cards'
const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$70/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://i.pinimg.com/1200x/0a/06/60/0a06600cc3cedeb49280b54114c88ce6.jpg",
    companyName: "Amazon",
    datePosted: "2 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://static.dezeen.com/uploads/2021/11/meta-facebook-rebranding-name-news_dezeen_2364_col_sq.jpg",
    companyName: "Meta",
    datePosted: "10 days ago",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://www.tailorbrands.com/wp-content/uploads/2021/01/apple_logo_1988.jpg",
    companyName: "Apple",
    datePosted: "3 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$75/hour",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/020/336/373/non_2x/netflix-logo-netflix-icon-free-free-vector.jpg",
    companyName: "Netflix",
    datePosted: "1 week ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hour",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://designwanted.com/wp-content/uploads/2023/10/Microsoft-_-Brands-_-Cover-image.png",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$68/hour",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2018/02/Logo-Tesla.jpg",
    companyName: "Tesla",
    datePosted: "6 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hour",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2017/05/Color-NVIDIA-Logo.jpg",
    companyName: "NVIDIA",
    datePosted: "9 days ago",
    post: "AI Research Intern",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$50/hour",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://cdn-icons-png.flaticon.com/512/732/732171.png",
    companyName: "Adobe",
    datePosted: "2 weeks ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hour",
    location: "Noida, India"
  },
  {
    brandLogo: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/openai-icon.png",
    companyName: "OpenAI",
    datePosted: "10 weeks ago",
    post: "Research Scientist",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$100/hour",
    location: "San Francisco, USA"
  }
];
console.log(jobOpenings);
  return (
    <>
    <div className='parent'>
      {jobOpenings.map (function(elem ,index){
        return <div key={index}>
        <Cards company={elem.companyName} date={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} logo={elem.brandLogo}/></div>
      })
      
    }
      
    </div>
    
    </>
  )
}

export default App 
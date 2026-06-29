import { Box, styled } from '@mui/material'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { getProducts } from '../../store/slices/productSlice.js'
import NavBar from '../../components/Home/NavBar.jsx'
import Banner from '../../components/Home/Banner.jsx'
import MidSlide from '../../components/Home/MidSlide.jsx'
import MidSection from '../../components/Home/MidSection.jsx'
import Slide from '../../components/Home/Slide.jsx'

const Component = styled(Box)(({ theme }) => ({
  padding: '20px 10px',
  backgroundColor: '#F2F2F2',
}))

function Home() {
  const { products, loading } = useSelector((state) => state.product)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getProducts())
  }, [dispatch])

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <>
      <NavBar />
      <Component>
        <Banner />
        <MidSlide products={products} />
        <MidSection />
        <Slide
          data={products}
          title="Discounts for You"
          timer={false}
          multi={true}
        />
        <Slide
          data={products}
          title="Suggested Items"
          timer={false}
          multi={true}
        />
        <Slide
          data={products}
          title="Top Selection"
          timer={false}
          multi={true}
        />
        <Slide
          data={products}
          title="Recommended Items"
          timer={false}
          multi={true}
        />
      </Component>
    </>
  )
}

export default Home

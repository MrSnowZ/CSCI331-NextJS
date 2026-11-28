export const metadata = {
  title: 'Nick K. - CSCI 331 NextJS Homework',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <a href="/">Home</a> | <a href="/counter">Counter</a> |{' '}
          <a href="/githublink">GitHub Link</a> | <a href="/store">Store</a>
        </nav>
        {children}
      </body>
    </html>
  )
}
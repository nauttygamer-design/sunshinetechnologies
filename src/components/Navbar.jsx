import React from 'react'

const Navbar = () => {
  return (
    <section class="row">
            <div class="col-md-12">
                {/* <!-- a nav with the navbar contents  --> */}
                <nav class="navbar navbar-expand-md bg-info">
                    <a href="/" class="navbar-brand text-dark">Sunshine Technologies</a>
                    <button class="navbar-toggler" data-bs-target="#navbarcollapse" data-bs-toggle="collapse">
                        <span class="navbar-toggler-icon "></span>
                    </button>
                    {/* <!-- a division containing links  --> */}
                    <div class="collapse navbar-collapse" id="navbarcollapse">
                        <div class="navbar-nav">
                            <a href="/" class="nav-link">Home</a>
                            <a href="/addproducts" class="nav-link">AddProducts</a>
                            <a href="/signup" class="nav-link">SignUp</a>
                            <a href="/signin" class="nav-link">SignIn</a>
                        </div>
                    </div>
                </nav>
            </div>
        </section>
  )
}

export default Navbar
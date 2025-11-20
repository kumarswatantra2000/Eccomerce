import { useState } from "react";
import { Link, NavLink } from "react-router";
import ai_logo from '../assets/img/ai_logo.png'
const Navbar = () => {

  const [isLoggedIn] = useState(false);

  return (
    <header className="bg-white">
      <div className="mx-auto max-w-screen-xl px-2 sm:px-2 lg:px-2">
        <div className="flex h-16 items-center justify-between">
          <div className="flex-1 md:flex md:items-center md:gap-8">
            <Link className="block text-teal-600" to={"/learn"}>
              <span className="sr-only">Home</span>
              <img src={ai_logo} alt="" className="h-16" />
            </Link>
          </div>

          <div className="md:flex md:items-center md:gap-2">
            <nav aria-label="Global" className="hidden md:block">
              <ul className="flex items-center gap-2 text-sm">
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `transition duration-700 rounded px-1 py-1 text-lg ${isActive
                        ? "text-blue-500 bg-gray-200 hover:text-gray-200 hover:bg-blue-500"
                        : "text-gray-500 hover:text-gray-500/75"
                      }`
                    }
                    to={"/"}
                  >
                    Home
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `transition duration-700 rounded px-1 py-1 text-lg ${isActive
                        ? "text-blue-500 bg-gray-200 hover:text-gray-200 hover:bg-blue-500"
                        : "text-gray-500 hover:text-gray-500/75"
                      }`
                    }
                    to={"/courses"}
                  >
                    Courses
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `transition duration-700 rounded px-1 py-1 text-lg ${isActive
                        ? "text-blue-500 bg-gray-200 hover:text-gray-200 hover:bg-blue-500"
                        : "text-gray-500 hover:text-gray-500/75"
                      }`
                    }
                    to={"/placement"}
                  >
                    Placement
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `transition duration-700 rounded px-1 py-1 text-lg ${isActive
                        ? "text-blue-500 bg-gray-200 hover:text-gray-200 hover:bg-blue-500"
                        : "text-gray-500 hover:text-gray-500/75"
                      }`
                    }
                    to={"/corporate-training"}
                  >
                    Corporate Training
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `transition duration-700 rounded px-1 py-1 text-lg ${isActive
                        ? "text-blue-500 bg-gray-200 hover:text-gray-200 hover:bg-blue-500"
                        : "text-gray-500 hover:text-gray-500/75"
                      }`
                    }
                    to={"/online-registration"}
                  >
                    Online Registration
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `transition duration-700 rounded px-1 py-1 text-lg ${isActive
                        ? "text-blue-500 bg-gray-200 hover:text-gray-200 hover:bg-blue-500"
                        : "text-gray-500 hover:text-gray-500/75"
                      }`
                    }
                    to={"/certificate"}
                  >
                    Certificate
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `transition duration-700 rounded px-1 py-1 text-lg ${isActive
                        ? "text-blue-500 bg-gray-200 hover:text-gray-200 hover:bg-blue-500"
                        : "text-gray-500 hover:text-gray-500/75"
                      }`
                    }
                    to={"/career-guidance"}
                  >
                    Career Guidance
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `transition duration-700 rounded px-1 py-1 text-lg ${isActive
                        ? "text-blue-500 bg-gray-200 hover:text-gray-200 hover:bg-blue-500"
                        : "text-gray-500 hover:text-gray-500/75"
                      }`
                    }
                    to={"/others"}
                  >
                    Others
                  </NavLink>
                </li>
              </ul>
            </nav>

            {
              isLoggedIn ? <UserMenu /> : <>
                <Link to={"login"} ><button className="btn btn-primary">login</button></Link>
                <Link to={"register"} ><button className="btn btn-success">register</button></Link>
              </>
            }

          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

const UserMenu = () => {
  return (
    <>
      <div className="md:relative md:block">
        <button
          type="button"
          className="overflow-hidden rounded-full border border-gray-300 shadow-inner"
        >
          <span className="sr-only">Toggle dashboard menu</span>

          <img
            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="size-10 object-cover"
          />
        </button>

        <div
          className="hidden absolute end-0 z-10 mt-0.5 w-56 divide-y divide-gray-100 rounded-md border border-gray-100 bg-white shadow-lg"
          role="menu"
        >
          <div className="p-2">
            <NavLink
              to={"/login"}
              className="block rounded-lg px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              role="menuitem"
            >
              My profile
            </NavLink>

            <NavLink
              to={"/login"}
              className="block rounded-lg px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              role="menuitem"
            >
              Billing summary
            </NavLink>

            <NavLink
              to={"/login"}
              className="block rounded-lg px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              role="menuitem"
            >
              Team settings
            </NavLink>
          </div>

          <div className="p-2">
            <form method="POST" action="#">
              <button
                type="submit"
                className="flex w-full items-center gap-2 rounded-lg px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                role="menuitem"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3"
                  />
                </svg>
                Logout
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="block md:hidden">
        <button className="rounded-sm bg-gray-100 p-2 text-gray-600 transition hover:text-gray-600/75">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </>
  );
};

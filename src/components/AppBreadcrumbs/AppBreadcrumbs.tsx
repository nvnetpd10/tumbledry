// import React from "react";
// import { Breadcrumbs, Typography, Link } from "@mui/material";
// import { Link as RouterLink } from "react-router-dom";
// import { useLocation } from "react-router";
// import isValidBase64 from "./utils/isValidBase64";
// import formatLabel from "./utils/formatLabel";
// import { CaretRight } from "@phosphor-icons/react";

// interface AppBreadcrumbsProps {
//   breadcrumbNameMap: Record<string, string>;
// }

// const AppBreadcrumbs: React.FC<AppBreadcrumbsProps> = ({
//   breadcrumbNameMap
// }) => {
//   const location = useLocation();
//   const isHomePage = location?.pathname === "/";
//   const pathnames = location.pathname.split("/").filter(x => x);

//   const crumbs = pathnames
//     .map((segment, index) => {
//       const to = `/${pathnames.slice(0, index + 1).join("/")}`;
//       const label = breadcrumbNameMap[to] || segment;
//       return { to, label, segment };
//     })
//     .filter(({ segment }) => !isValidBase64(decodeURIComponent(segment)));

//   return (
//     <nav aria-label="breadcrumb">

//       <Breadcrumbs
//         separator={<CaretRight size={16} weight="fill" color="black" />}
//         aria-label="breadcrumb"
//         sx={{ marginBottom: 2 }}
//       >
//         {/* {
//                     !isHomePage &&
//                     <Link
//                         underline="hover"
//                         color="inherit"
//                         component={RouterLink}
//                         to="/"
//                         sx={{
//                             fontSize: "0.9rem",
//                             fontFamily: "Inter",
//                             fontWeight: 500,
//                         }}
//                     >
//                         Home
//                     </Link>
//                 } */}
//         {crumbs.map(({ to, label }, idx) => {
//           const isLast = idx === crumbs.length - 1;
//           const definedLabel = typeof label === "string"; // frontend hardcoded routes

//           // Unpack name & clickable flag
//           let name: string;
//           let clickable: boolean;

//           if (typeof label === "object") {
//             name = label.name;
//             // hasHash true  => non-clickable
//             // hasHash false => clickable
//             clickable = !label.hasHash;
//           } else {
//             name = label;
//             clickable = false;
//           }

//           // Final crumb is always non-clickable
//           if (!clickable || isLast) {
//             return (
//               <Typography
//                 key={to}
//                 color="#888888"
//                 sx={{
//                   fontSize: "14px",
//                   fontWeight: isLast ? 600 : 400,
//                   color: isLast ? "black" : "#888888"
//                 }}
//               >
//                 {definedLabel ? formatLabel(name) : name}
//               </Typography>
//             );
//           }

//           // Otherwise render as link
//           return (
//             <Link
//               key={to}
//               component={RouterLink}
//               to={to}
//               underline="hover"
//               color="inherit"
//               sx={{ fontSize: "14px", color: "#888888", fontWeight: 400 }}
//             >
//               {definedLabel ? formatLabel(name) : name}
//             </Link>
//           );
//         })}
//       </Breadcrumbs>
//     </nav>
//   );
// };

// export default AppBreadcrumbs;

import React from "react";
import { Breadcrumbs, Typography, Link } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useLocation } from "react-router";
import isValidBase64 from "./utils/isValidBase64";
import formatLabel from "./utils/formatLabel";
import { CaretRight } from "@phosphor-icons/react";

interface AppBreadcrumbsProps {
  breadcrumbNameMap: Record<string, string>;
}

const AppBreadcrumbs: React.FC<AppBreadcrumbsProps> = ({
  breadcrumbNameMap
}) => {
  const location = useLocation();
  const isHomePage = location?.pathname === "/";
  const pathnames = location.pathname.split("/").filter(x => x);

  const crumbs = pathnames
    .map((segment, index) => {
      const to = `/${pathnames.slice(0, index + 1).join("/")}`;
      const label = breadcrumbNameMap[to] || segment;
      return { to, label, segment };
    })
    .filter(({ segment }) => !isValidBase64(decodeURIComponent(segment)));

  const noBreadcrumbRoutes = ["/dash-board"];

  const shouldHideBreadcrumb = noBreadcrumbRoutes.includes(location?.pathname);

  if (shouldHideBreadcrumb) {
    return null;
  }

  return (
    <nav aria-label="breadcrumb">
      <Breadcrumbs
        separator={<CaretRight size={16} weight="fill" color="#737373" />}
        aria-label="breadcrumb"
        sx={{ marginBottom: 2 }}
      >
        {/* {
          !isHomePage &&
          <Link
            underline="hover"
            color="inherit"
            component={RouterLink}
            to="/"
            sx={{
              fontSize: "0.9rem",
              fontFamily: "Inter",
              fontWeight: 500,
            }}
          >
            Home
          </Link>
        } */}
        {crumbs.map(({ to, label }, idx) => {
          const isLast = idx === crumbs.length - 1;
          const definedLabel = typeof label === "string"; // frontend hardcoded routes

          // Unpack name & clickable flag
          let name: string;
          let clickable: boolean;

          if (typeof label === "object") {
            name = label.name;
            // hasHash true  => non-clickable
            // hasHash false => clickable
            clickable = !label.hasHash;
          } else {
            name = label;
            clickable = false;
          }

          // Final crumb is always non-clickable
          if (!clickable || isLast) {
            return (
              <Typography
                key={to}
                color="#888888"
                sx={{
                  fontSize: "14px",
                  fontWeight: isLast ? 700 : 400,
                  color: isLast ? "black" : "#888888",
                  fontFamily: "Poppins"
                }}
              >
                {definedLabel ? formatLabel(name) : name}
              </Typography>
            );
          }

          // Otherwise render as link
          return (
            <Link
              key={to}
              component={RouterLink}
              to={to}
              underline="hover"
              color="inherit"
              sx={{
                fontSize: "14px",
                color: "#888888",
                fontWeight: 400,
                fontFamily: "Poppins"
              }}
            >
              {definedLabel ? formatLabel(name) : name}
            </Link>
          );
        })}
      </Breadcrumbs>
    </nav>
  );
};

export default AppBreadcrumbs;

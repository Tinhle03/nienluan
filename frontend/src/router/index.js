import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/", component: () => import("../views/Home.vue") },
  { path: "/login", component: () => import("../views/Login.vue") },
  { path: "/register", component: () => import("../views/Register.vue") },
  { path: "/posts/:id", component: () => import("../views/PostDetail.vue") },
  {
    path: "/create",
    component: () => import("../views/CreatePost.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/profile",
    component: () => import("../views/Profile.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/admin",
    component: () => import("../views/Admin.vue"),
    meta: { requiresAdmin: true },
  },
  { path: "/messages", component: () => import("../views/Messages.vue"), meta: { requiresAuth: true } },
  { path: "/messages/:id", component: () => import("../views/Messages.vue"), meta: { requiresAuth: true } },
  { path: "/notifications", component: () => import("../views/Notifications.vue"), meta: { requiresAuth: true } },
  // Thêm vào mảng routes:
  {
    path: "/posts/:id/edit",
    component: () => import("../views/EditPost.vue"),
    meta: { requiresAuth: true },
  },
];

const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (to.meta.requiresAuth && !token) return next("/login");
  if (to.meta.requiresAdmin && user?.role !== "admin") return next("/");
  next();
});

export default router;

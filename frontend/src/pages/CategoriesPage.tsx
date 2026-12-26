import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Search, Award, ArrowRight, Briefcase, Users, FolderPlus, X, Clock } from "lucide-react";
import { api } from "../api/client";
import { projectsApi } from "../api/marketplace";
import { professionalsApi } from "../api/professionals";
import { CategoryIcon } from "../components/CategoryIcon";
import { useAuth } from "../context/AuthContext";
import { formatBudgetRange } from "../utils/currency";

export const CategoriesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();
  const selectedSlug = searchParams.get("category") || "";
  const urlSearch = searchParams.get("search") || "";

  const [search, setSearch] = useState(urlSearch);
  const [filterRegulated, setFilterRegulated] = useState<boolean | null>(null);

  useEffect(() => {
    setSearch(urlSearch);
  }, [urlSearch]);

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: api.getCategories,
  });

  const selectedCategory = categories.find(
    (c) => c.slug === selectedSlug || c.id === selectedSlug
  );

  const { data: categoryProjects = [] } = useQuery({
    queryKey: ["category-projects", selectedCategory?.id],
    queryFn: () =>
      projectsApi.list({ category_id: selectedCategory?.id, status: "open" }),
    enabled: !!selectedCategory?.id,
  });

  const { data: categoryProfessionals = [] } = useQuery({
    queryKey: ["category-professionals", selectedCategory?.name],
    queryFn: () =>
      professionalsApi.list({
        query: selectedCategory?.name.split("&")[0].trim(),
        limit: 6,
      }),
    enabled: !!selectedCategory,
  });

  const filtered = categories.filter((cat) => {
    const matchesSearch =
      cat.name.toLowerCase().includes(search.toLowerCase()) ||
      cat.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filterRegulated === null ? true : cat.is_regulated === filterRegulated;
    return matchesSearch && matchesFilter;
  });

  const clearCategorySelection = () => {
    const next = new URLSearchParams(searchParams);
    next.delete("category");
    setSearchParams(next);
  };

  const isCustomer = user?.roles.includes("customer");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          {selectedCategory ? selectedCategory.name : "Explore Professional Categories"}
        </h1>
        <p className="text-sm text-slate-400 mt-2 max-w-2xl">
          {selectedCategory
            ? selectedCategory.description
            : "Browse verified independent consultants, specialized agencies, and technical specialists across 15 core disciplines."}
        </p>
      </div>

      {/* Focused Category Workspace Panel when navigated from Footer or Home Card */}
      {selectedCategory && (
        <div className="rounded-3xl bg-slate-900/95 border border-indigo-500/30 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                <CategoryIcon name={selectedCategory.icon_name} className="w-7 h-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-white">{selectedCategory.name}</h2>
                  {selectedCategory.is_regulated && (
                    <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      Authorized Only
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1">{selectedCategory.description}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={clearCategorySelection}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition self-start cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              All 15 Categories
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={`/projects?category=${encodeURIComponent(selectedCategory.slug)}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition"
            >
              <Briefcase className="w-4 h-4" />
              Browse Open Projects ({categoryProjects.length})
            </Link>
            <Link
              to={`/professionals?query=${encodeURIComponent(selectedCategory.name.split("&")[0].trim())}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition"
            >
              <Users className="w-4 h-4 text-indigo-400" />
              Find Specialists
            </Link>
            <Link
              to={isCustomer ? "/projects/new" : "/register"}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition"
            >
              <FolderPlus className="w-4 h-4 text-emerald-400" />
              Post a Project Brief
            </Link>
          </div>

          {categoryProjects.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Active Projects in {selectedCategory.name}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categoryProjects.slice(0, 4).map((proj) => (
                  <Link
                    key={proj.id}
                    to={`/projects/${proj.id}`}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500/40 transition flex flex-col justify-between gap-2"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-white line-clamp-1">{proj.title}</h4>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{proj.description}</p>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800/80">
                      <span className="font-semibold text-emerald-400">
                        {formatBudgetRange(proj.budget_min, proj.budget_max, proj.currency_code).usdRange}
                      </span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(proj.deadline).toLocaleDateString()}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {categoryProfessionals.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Specialists &amp; Consultants
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {categoryProfessionals.slice(0, 3).map((prof) => (
                  <Link
                    key={prof.id}
                    to={`/professionals/${prof.id}`}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500/40 transition space-y-1.5"
                  >
                    <h4 className="text-sm font-bold text-white line-clamp-1">{prof.display_name}</h4>
                    <p className="text-xs text-indigo-400 line-clamp-1">{prof.title}</p>
                    <p className="text-[11px] text-slate-400 line-clamp-2">{prof.biography}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2 bg-slate-950/60 rounded-xl border border-slate-800/80 w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-500 shrink-0" />
          <input
            type="text"
            placeholder="Filter categories by name or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterRegulated(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              filterRegulated === null
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            All Categories ({categories.length})
          </button>
          <button
            onClick={() => setFilterRegulated(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
              filterRegulated === true
                ? "bg-amber-500 text-slate-950 font-bold"
                : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Regulated Services
          </button>
        </div>
      </div>

      {/* Categories Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="h-44 rounded-2xl bg-slate-900/60 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((category) => {
            const isSelected = selectedCategory?.id === category.id;
            return (
              <Link
                key={category.id}
                to={`/categories?category=${encodeURIComponent(category.slug)}`}
                className={`group rounded-2xl bg-slate-900/95 backdrop-blur-md hover:bg-slate-900 border p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-md hover:shadow-indigo-500/10 ${
                  isSelected
                    ? "border-indigo-500 ring-1 ring-indigo-500/40"
                    : "border-slate-800 hover:border-indigo-500/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <CategoryIcon name={category.icon_name} className="w-6 h-6" />
                    </div>
                    {category.is_regulated && (
                      <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        Authorized Only
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-indigo-400">
                  <span>View Listings</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

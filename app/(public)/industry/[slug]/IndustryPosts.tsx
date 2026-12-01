"use client"

import React, { useEffect } from "react"
import BackToBlogBtn from "@/app/components/BackToBlogBtn"
import BackToBlogFooter from "@/app/components/BackToBlogFooter"
import LatestArticles from "@/app/components/LatestArticlesX"
import Tag from "@/app/components/Tag"
import Image from "next/image"
import Link from "next/link"
import calculateReadTime from "@/utils/calculateReadTime"
import ShareWidget from "@/app/components/Share"
import SponsorCarousel from "@/app/components/LogoCarousel"

import type { TocItem } from "@/lib/toc"
import type { PostDetail } from "@/utils/blogTypes"
import TableOfContents from "@/app/components/TableOfContents"
import NewsletterBanner from "@/app/components/NewsletterBanner"
import AuthorAvatar from "@/app/components/AuthorAvatar"

interface Props {
  post: PostDetail
  html: string
  toc: TocItem[]
}

export default function IndustryPost({ post, html, toc }: Props) {
  useEffect(() => {
    if (!html || !window.location.hash) return
    const id = decodeURIComponent(window.location.hash.slice(1))
    document.getElementById(id)?.scrollIntoView()
  }, [html])

  return (
    <section id="blog-post">
      <div className="mx-auto max-w-screen-xl px-4 pt-0 ">
        <div className="grid grid-cols-1 md:grid-cols-[8fr_4fr] gap-8  ">
          <section className="mt-5" id="blog-post-content">
            <div>
              <Tag
                text={post?.categories?.[0]?.Title || ""}
                section="industry"
              />
              <h1 className="text-black text-base leading-10 my-5 font-bold">
                {post?.Title || post?.title || "FOST"}
              </h1>

              <div className="flex gap-x-2 items-center">
                <AuthorAvatar
                  url={post?.authors?.Avatar?.url}
                  name={post?.authors?.Name}
                  lastname={post?.authors?.Lastname}
                />
                <div className="flex justify-between w-full">
                  <div>
                    <span className=" text-[#000000] text-[23px] font-semibold">
                      {post?.authors?.Name || "Author"}{" "}
                    </span>
                    <span className=" text-[#000000] text-[23px] font-semibold">
                      {" "}
                      {post?.authors?.Lastname || "Author"}{" "}
                    </span>
                    <p className="text-[12px]">
                      FUTURE OF SOFTWARE TECHNOLOGIES
                    </p>
                  </div>
                  <div className="flex items-end justify-end gap-2 ">
                    <span className="text-[12px] uppercase">
                      {calculateReadTime(post?.Content || "")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-64 w-full overflow-hidden  mt-10 mb-3">
              <div className="flex justify-center">
                <img
                  src={
                    post?.Featured_Image?.url ||
                    `https://dummyimage.com/1920x1080/000/fff&text=FOST`
                  }
                  alt={
                    post?.Featured_Image?.alternativeText || post?.Title || post?.title || ""
                  }
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
            <div
              dangerouslySetInnerHTML={{ __html: html }}
              id="post-content"
              className="mt-10 article"
            />

            <ShareWidget section="industry" />
          </section>
          <section id="blog-post-sidebar" className="bg-[#0B182F] sticky top-0">
            <div className="sticky  p-8 sticky top-0">
              {toc.length > 1 && (
                <TableOfContents items={toc} title={post?.Title || post?.title || ""} />
              )}

              {/* ADDS SECTION */}
              <div className=" flex flex-col gap-5"></div>
            </div>
          </section>
        </div>
      </div>
      <NewsletterBanner />
    </section>
  )
}

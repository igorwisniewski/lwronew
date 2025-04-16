'use client';

import React from 'react';
import NavDefault from "@/comps/nav";

const Page = () => {
    const imageUrls = [
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-1.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-2.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-3.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-4.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-5.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-6.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-7.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-8.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-9.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-10.jpg',
        'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-11.jpg',
    ];

    const columns = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11]];

    return (
        <>
            <NavDefault />
            <div className="flex w-full min-h-screen">
                <div className="w-full xl:w-[50%] h-screen">
                    <div className="flex flex-col w-[80%] mx-auto h-screen justify-around items-center">
                        <h1 className='text-4xl md:text-4xl lg:text-5xl'> Nagłówek </h1>
                        <p className='w-[95%] text-justify text-base sm:w-[80%]'>
                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Porro, eum. Magnam veniam assumenda inventore mollitia officia quam recusandae ipsam ipsa nesciunt. Ducimus praesentium quisquam possimus quas esse vero ullam id?
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium enim asperiores aut qui a deleniti vel id, repellat at iste aliquam eaque labore deserunt esse quas nihil fugiat soluta ex?
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium enim asperiores aut qui a deleniti vel id, repellat at iste aliquam eaque labore deserunt esse quas nihil fugiat soluta ex?
                        </p>
                    </div>
                </div>
                <div className="hidden w-full h-screen xl:w-[50%] xl:grid grid-cols-2 xl:grid-cols-4 gap-4 mt-10">
                    {columns.map((column, columnIndex) => (
                        <div key={columnIndex} className="grid gap-4">
                            {column.map((imageIndex) => (
                                <div key={imageIndex} className="aspect-w-26 aspect-h-11 overflow-hidden">
                                    <img
                                        className="max-w-full object-cover rounded-2xl"
                                        src={imageUrls[imageIndex]}
                                        alt={`Image ${imageIndex + 1}`}
                                    />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full min-h-screen flex justify-center items-center">
                <div className="w-[90%] md:w-[80%] mx-auto py-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="flex flex-col items-center">
                            <div className="w-full h-[300px] bg-[#cad42f] rounded-[20px] mb-4"></div>
                            <h2 className="text-2xl font-bold pb-2 text-center">NAGŁÓWEK H2</h2>
                            <p className="text-base text-center w-[90%]">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempora
                                blanditiis modi dolorem eius illo error praesentium accusamus numquam
                                quae! Eos ab necessitatibus quis laboriosam fugiat repellendus hic
                                nesciunt eaque ipsum!
                            </p>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-full h-[300px] bg-[#cad42f] rounded-[20px] mb-4"></div>
                            <h2 className="text-2xl font-bold pb-2 text-center">NAGŁÓWEK H2</h2>
                            <p className="text-base text-center w-[90%]">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempora
                                blanditiis modi dolorem eius illo error praesentium accusamus numquam
                                quae! Eos ab necessitatibus quis laboriosam fugiat repellendus hic
                                nesciunt eaque ipsum!
                            </p>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-full h-[300px] bg-[#cad42f] rounded-[20px] mb-4"></div>
                            <h2 className="text-2xl font-bold pb-2 text-center">NAGŁÓWEK H2</h2>
                            <p className="text-base text-center w-[90%]">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempora
                                blanditiis modi dolorem eius illo error praesentium accusamus numquam
                                quae! Eos ab necessitatibus quis laboriosam fugiat repellendus hic
                                nesciunt eaque ipsum!
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full flex flex-col justify-center items-center gap-8 md:gap-16 lg:gap-32 px-4 md:px-8">
                <h5 className="text-4xl m-[5rem] text-center">NAGŁÓWEK 2</h5>

                <div className="flex flex-col md:flex-row w-full md:w-[90%]">
                    <div className="w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0">
                        <div className="relative inline-block w-[90%] md:w-[80%]">
                            <img src="./mainBg.webp" alt="image" className="relative z-10 rounded-md" />
                            <div className="absolute -top-4 md:-top-7 -left-4 md:-left-7 bg-[#cad42f]  rounded-md w-full h-full -z-10"></div>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2 flex justify-center items-center">
                        <h5 className="text-2xl sm:w-[50%] w-[90%] text-center mb-4">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Assumenda illo quod, nisi
                        </h5>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row-reverse w-full md:w-[90%]">
                    <div className="w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0">
                        <div className="relative inline-block w-[90%] md:w-[80%]">
                            <img src="./mainBg.webp" alt="image" className="relative z-10 rounded-md" />
                            <div className="absolute -top-4 md:-top-7 left-4 md:left-7 bg-[#cad42f] rounded-md w-full h-full -z-10"></div>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2 flex justify-center items-center">
                        <h5 className="text-2xl sm:w-[50%] w-[90%] text-center mb-4">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Assumenda illo quod, nisi
                        </h5>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center min-h-screen py-2">
                <main className="flex flex-col items-center justify-center w-full flex-1 px-4 sm:px-10 md:px-20 text-center">
                    <h1 className="text-3xl sm:text-4xl m-[3rem] sm:m-[5rem] text-center">
                        Poznaj naszych instruktorów
                    </h1>
                    <div className="flex flex-col sm:flex-row mt-10 w-full sm:w-auto">
                        <div className="bg-[#cad42f] w-full sm:w-64 h-96 rounded-lg mb-5 sm:mb-0 sm:mr-5 max-w-[90%] mx-auto"></div>
                        <div className="bg-[#cad42f] w-full sm:w-64 h-96 rounded-lg max-w-[90%] mx-auto"></div>
                    </div>
                </main>
            </div>

        </>
    );
};

export default Page;
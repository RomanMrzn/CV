import React from 'react'
import Container from '../utils/Container'


const templateData = [
    {
        id: 1,
        name: "Professional Resume",
        image: "https://s3.eu-west-2.amazonaws.com/resumedone-eu-west-2-staging/BN5jKoqcY5-photo.png",
    },
    {
        id: 2,
        name: "Creative Resume",
        image: "https://s3.eu-west-2.amazonaws.com/resumedone-eu-west-2-staging/BN5jKoqcY5-photo.png",
    },
    {
        id: 3,
        name: "Modern Resume",
        image: "https://s3.eu-west-2.amazonaws.com/resumedone-eu-west-2-staging/BN5jKoqcY5-photo.png",
    },
    {
        id: 4,
        name: "Minimal Resume",
        image: "https://s3.eu-west-2.amazonaws.com/resumedone-eu-west-2-staging/BN5jKoqcY5-photo.png",
    },
]

const Templates = () => {
    return (
        <Container>
            <h1 className="text-3xl font-bold text-center my-8">Choose Your Template</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {templateData.map((template) => (
                    <div
                        key={template.id}
                        className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transition-transform"
                    >
                        <img
                            src={template.image}
                            alt={template.name}
                            className="w-full h-64 object-cover"
                        />
                        <div className="p-4">
                            <h2 className="text-lg font-semibold text-gray-800">{template.name}</h2>
                        </div>
                    </div>
                ))}
            </div>
        </Container>
    )
}

export default Templates

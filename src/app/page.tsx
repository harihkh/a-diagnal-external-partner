"use client";

import { Button, Typography } from "eaf-web-components";

export default function Home() {
  const handleButtonClick = () => {
    alert("Button clicked!");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 bg-white p-8 rounded-lg shadow-sm border">
          <Typography variant="h1" className="text-gray-900 mb-4">
            Component Library Demo
          </Typography>
          <Typography variant="p" className="text-gray-600">
            Demonstrating Button and Typography components from the eaf-web-components library
          </Typography>
        </div>

        {/* Typography Examples */}
        <section className="mb-12 bg-white p-8 rounded-lg shadow-sm border">
          <Typography variant="h2" className="text-gray-900 mb-6">
            Typography Examples
          </Typography>

          <div className="space-y-4 mb-8">
            <Typography variant="h1" className="text-gray-900">
              Heading 1
            </Typography>
            <Typography variant="h2" className="text-gray-900">
              Heading 2
            </Typography>
            <Typography variant="h3" className="text-gray-900">
              Heading 3
            </Typography>
            <Typography variant="h4" className="text-gray-900">
              Heading 4
            </Typography>
            <Typography variant="h5" className="text-gray-900">
              Heading 5
            </Typography>
            <Typography variant="h6" className="text-gray-900">
              Heading 6
            </Typography>
            <Typography variant="p" className="text-gray-700">
              This is paragraph text - the default text style.
            </Typography>
            <Typography variant="small" className="text-gray-600">
              This is small text
            </Typography>
            <Typography variant="muted" className="text-gray-500">
              This is muted text
            </Typography>
            <Typography variant="lead" className="text-gray-600">
              This is lead text
            </Typography>
          </div>

          <div className="space-y-4">
            <Typography variant="h3" className="text-gray-900">
              Text Variants
            </Typography>
            <Typography variant="p" className="text-gray-700">
              Primary text
            </Typography>
            <Typography variant="small" className="text-gray-600">
              Small text
            </Typography>
            <Typography variant="muted" className="text-gray-500">
              Muted text
            </Typography>
            <Typography variant="lead" className="text-gray-600">
              Lead text
            </Typography>
          </div>
        </section>

        {/* Button Examples */}
        <section className="mb-12 bg-white p-8 rounded-lg shadow-sm border">
          <Typography variant="h2" className="text-gray-900 mb-6">
            Button Examples
          </Typography>

          <div className="space-y-6">
            {/* Button Variants */}
            <div>
              <Typography variant="h3" className="text-gray-900 mb-4">
                Button Variants
              </Typography>
              <div className="flex flex-wrap gap-4">
                <Button variant="primary" onClick={handleButtonClick}>
                  Primary Button
                </Button>
                <Button variant="secondary" onClick={handleButtonClick}>
                  Secondary Button
                </Button>
                <Button variant="outline" onClick={handleButtonClick}>
                  Outline Button
                </Button>
                <Button variant="outline" onClick={handleButtonClick}>
                  Outline Button (Alternative)
                </Button>
              </div>
            </div>

            {/* Button Sizes */}
            <div>
              <Typography variant="h3" className="text-gray-900 mb-4">
                Button Sizes
              </Typography>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="sm" onClick={handleButtonClick}>
                  Small Button
                </Button>
                <Button size="md" onClick={handleButtonClick}>
                  Medium Button
                </Button>
                <Button size="lg" onClick={handleButtonClick}>
                  Large Button
                </Button>
              </div>
            </div>

            {/* Disabled Button */}
            <div>
              <Typography variant="h3" className="text-gray-900 mb-4">
                Disabled State
              </Typography>
              <div className="flex flex-wrap gap-4">
                <Button disabled onClick={handleButtonClick}>
                  Disabled Button
                </Button>
                <Button variant="outline" disabled onClick={handleButtonClick}>
                  Disabled Outline
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Combined Example */}
        <section className="bg-white p-8 rounded-lg shadow-sm border">
          <Typography variant="h2" className="text-gray-900 mb-4">
            Combined Example
          </Typography>
          <Typography variant="p" className="text-gray-700 mb-6">
            Here's how you might use these components together in a real application:
          </Typography>

          <div className="mt-6 space-y-4">
            <Typography variant="h4" className="text-gray-900">
              Welcome to Our Application
            </Typography>
            <Typography variant="p" className="text-gray-700">
              This is a demonstration of how the Button and Typography components work together to create a cohesive user interface.
            </Typography>
            <div className="flex gap-4 pt-4">
              <Button variant="primary" onClick={handleButtonClick}>
                Get Started
              </Button>
              <Button variant="outline" onClick={handleButtonClick}>
                Learn More
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

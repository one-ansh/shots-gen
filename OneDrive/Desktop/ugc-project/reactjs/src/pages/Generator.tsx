import { useState } from "react";
import Title from "../components/Title";
import UploadZone from "../components/UploadZone";
import { Loader2Icon, RectangleHorizontal, RectangleVertical, Wand2Icon } from "lucide-react";
import { PrimaryButton } from "../components/Buttons";

const Generator = () => {

    const [name, setName] = useState('');
    const [productName, setProductName] = useState('');
    const [productDescription, setProductDescription] = useState('');
    const [aspectRatio, setAspectRatio] = useState('9:16');
    const [productImage, setProductImage] = useState<File | null>(null);
    const [modelImage, setModelImage] = useState<File | null>(null);
    const [userPrompt, setUserPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(true);


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>,
        type: 'product' | 'model') => {
        if (e.target.files && e.target.files[0]) {
            if (type === 'product') setProductImage(e.target.files[0]);
            else setModelImage(e.target.files[0]);
        }
    }

    const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
    }


    return (
        <div className="min-h-screen text-white p-6 md:p-12 mt-28">

            <form onSubmit={handleGenerate} className="max-w-4xl mx-auto mb-40">
                <Title heading='Create In-context Image' description="Upload product images and a model - AI instantly produces professional lifestyle imagery and short videos." />

                <div className="flex gap-20 max-sm:flex-col items-start justify-between">
                    {/* left col */}
                    <div className="flex flex-col w-full sm:max-w-60 gap-8 mt-8">
                        <UploadZone label="Product Image" file={productImage} onClear={() => setProductImage(null)}
                            onChange={(e) => handleFileChange(e, 'product')} />

                        <UploadZone label="Model Image" file={modelImage} onClear={() => setModelImage(null)}
                            onChange={(e) => handleFileChange(e, 'model')} />
                    </div>

                    {/* Right Col */}
                    <div className=" w-full text-gray-300">
                        <div className="mb-4 text-gray-300" >
                            <label htmlFor="name" className="block text-sm mb-4">Project Name</label>
                            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)}
                                className="w-full bg-white/3 border-2 p-4 rounded-lg border-violet-200/10 focus:border-violet-500/50 outline-none text-sm transition-all"
                                placeholder="Enter project name" required />
                        </div>
                        <div className="mb-4 text-gray-300">
                            <label htmlFor="productName" className="block text-sm mb-4">Product Name</label>
                            <input type="text" id="name" value={productName} onChange={(e) => setProductName(e.target.value)}
                                className="w-full bg-white/3 border-2 p-4 rounded-lg border-violet-200/10 focus:border-violet-500/50 outline-none text-sm transition-all"
                                placeholder="Enter product name" required />
                        </div>
                        <div className="mb-4 text-gray-300">
                            <label htmlFor="productDescription" className="block text-sm mb-4">Product Description <span className="text-violet-400 text-xs">(optional)
                            </span>
                            </label>
                            <textarea id="productDescription" rows={4} value={productDescription} onChange={(e) => setProductDescription(e.target.value)}
                                className="w-full bg-white/3 border-2 p-4 rounded-lg border-violet-200/10 focus:border-violet-500/50 outline-none text-sm transition-all"
                                placeholder="Enter product description" required />
                        </div>

                        <div className="mb-4 text-gray-300" >
                            <label className="block text-sm mb-4">Aspect Ratio</label>
                            <div className="flex gap-3">
                                <RectangleVertical onClick={() => setAspectRatio('9:16')}
                                    className={`p-2.5 size-13 bg-white/6 rounded transition-all ring-2 ring-transparent cursor-pointer ${aspectRatio === '9:16' ? 'ring-violet-500/50 bg-white/10' : ''}`} />
                                <RectangleHorizontal onClick={() => setAspectRatio('16:9')}
                                    className={`p-2.5 size-13 bg-white/6 rounded transition-all ring-2 ring-transparent cursor-pointer ${aspectRatio === '16:9' ? 'ring-violet-500/50 bg-white/10' : ''}`} />

                            </div>

                        </div>
                        <div className="mb-4 text-gray-300">
                            <label htmlFor="userPrompt" className="block text-sm mb-4">User Prompt <span className="text-violet-400 text-xs">(optional)
                            </span>
                            </label>
                            <textarea id="userPrompt" rows={4} value={userPrompt} onChange={(e) => setUserPrompt(e.target.value)}
                                className="w-full bg-white/3 border-2 p-4 rounded-lg border-violet-200/10 focus:border-violet-500/50 outline-none text-sm transition-all"
                                placeholder="Enter your prompt!" required />
                        </div>
                    </div>
                </div>

                <div className="flex justify-center mt-10">
                    <PrimaryButton>
                        {isGenerating ?
                            (<><Loader2Icon className="size-5 animate-spin" /> Generating...</>)
                            : (<>
                                <Wand2Icon className="size-5"
                                />Generate Image

                            </>)}
                    </PrimaryButton>
                </div>
            </form>

        </div>
    )
}

export default Generator